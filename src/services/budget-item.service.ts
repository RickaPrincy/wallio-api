import { DataSource, Not, Repository } from "typeorm";
import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";

import { PaginationParams } from "@wallio/rest/decorator";
import { Criteria } from "@wallio/services/common/criteria";
import { BudgetItem } from "@wallio/entities";
import { findByCriteria } from "@wallio/services/common/find-by-criteria";
import { assertNotOwnedByOthers } from "@wallio/services/common/assert-not-owned-by-others";
import { UPDATED_AT_CREATED_AT_ORDER_BY } from "./common/default-order-by";

@Injectable()
export class BudgetItemService {
  constructor(
    @InjectRepository(BudgetItem)
    private readonly repository: Repository<BudgetItem>,
    private readonly dataSource: DataSource
  ) {}

  async findAll(pagination: PaginationParams, criteria: Criteria<BudgetItem>) {
    return await findByCriteria<BudgetItem>({
      repository: this.repository,
      criteria,
      pagination,
      order: UPDATED_AT_CREATED_AT_ORDER_BY,
      withDeleted: true,
      // budget is not eager, but the mapper needs it for budgetId.
      relations: { budget: true },
    });
  }

  async saveAll(userId: string, items: BudgetItem[]): Promise<BudgetItem[]> {
    return await this.dataSource.transaction(async (manager) => {
      await assertNotOwnedByOthers({
        manager,
        entity: BudgetItem,
        ids: items.map((item) => item.id),
        ownedByOthers: { budget: { user: { id: Not(userId) } } },
        name: "budget items",
      });

      return await manager.save(BudgetItem, items);
    });
  }

  async count(criteria?: Criteria<BudgetItem>): Promise<number> {
    return await this.repository.count({
      where: criteria as any,
      withDeleted: true,
    });
  }
}
