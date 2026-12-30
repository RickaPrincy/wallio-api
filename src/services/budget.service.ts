import { DataSource, In, Not, Repository } from "typeorm";
import { BadRequestException, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";

import { Budget } from "@wallio/entities";
import { Criteria } from "@wallio/services/common/criteria";
import { PaginationParams } from "@wallio/rest/decorator";
import { UPDATED_AT_CREATED_AT_ORDER_BY } from "@wallio/services/common/default-order-by";
import { findByCriteria } from "@wallio/services/common/find-by-criteria";
import { assertNotOwnedByOthers } from "@wallio/services/common/assert-not-owned-by-others";

const MAX_BUDGETS = 100;

@Injectable()
export class BudgetService {
  constructor(
    @InjectRepository(Budget)
    private readonly repository: Repository<Budget>,
    private readonly dataSource: DataSource
  ) {}

  async findAll(pagination: PaginationParams, criteria: Criteria<Budget>) {
    return await findByCriteria<Budget>({
      repository: this.repository,
      criteria,
      pagination,
      order: UPDATED_AT_CREATED_AT_ORDER_BY,
      withDeleted: true,
    });
  }

  async saveAll(userId: string, budgets: Budget[]): Promise<Budget[]> {
    return await this.dataSource.transaction(async (manager) => {
      await assertNotOwnedByOthers({
        manager,
        entity: Budget,
        ids: budgets.map((budget) => budget.id),
        ownedByOthers: { user: { id: Not(userId) } },
        name: "budgets",
      });

      return await manager.save(Budget, budgets);
    });
  }

  async findByIds(userId: string, budgetIds: string[]) {
    const uniqueBudgetIds = Array.from(new Set(budgetIds));

    if (uniqueBudgetIds.length > MAX_BUDGETS) {
      throw new BadRequestException("Too many budgets requested");
    }

    const budgets = await this.findAll(
      { page: 1, pageSize: uniqueBudgetIds.length },
      { id: In(uniqueBudgetIds), user: { id: userId } }
    );

    if (budgets.length !== uniqueBudgetIds.length) {
      throw new BadRequestException(
        "One or more budgets are invalid or do not belong to you"
      );
    }

    return budgets;
  }

  async count(criteria?: Criteria<Budget>): Promise<number> {
    return await this.repository.count({
      where: criteria as any,
      withDeleted: true,
    });
  }
}
