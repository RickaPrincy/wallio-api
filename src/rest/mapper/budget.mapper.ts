import { Repository } from "typeorm";
import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";

import { Budget as DomainBudget, User } from "@wallio/entities";
import { Budget as RestBudget } from "@wallio/rest/model";

@Injectable()
export class BudgetMapper {
  constructor(
    @InjectRepository(DomainBudget)
    private readonly budgetRepository: Repository<DomainBudget>
  ) {}

  toRestList(budgets: DomainBudget[]): RestBudget[] {
    return budgets.map((budget) => this.toRest(budget));
  }

  toRest(budget: DomainBudget): RestBudget {
    const { user: _user, items: _items, ...restBudget } = budget;
    return restBudget;
  }

  toDomainList(budgets: RestBudget[], user: User): DomainBudget[] {
    return budgets.map((budget) => this.toDomain(budget, user));
  }

  toDomain(restBudget: RestBudget, user: User): DomainBudget {
    // The client always pushes whole rows and leaves a cleared field out:
    // null it here, or saving would keep the old value.
    return this.budgetRepository.create({
      ...restBudget,
      finishedAt: restBudget.finishedAt ?? null,
      user,
    });
  }
}
