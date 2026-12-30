import { Repository } from "typeorm";
import { BadRequestException, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";

import {
  Budget,
  BudgetItem as DomainBudgetItem,
  BUDGET_ITEM_PRIORITIES,
  BUDGET_ITEM_TYPES,
} from "@wallio/entities";
import { BudgetItem as RestBudgetItem } from "@wallio/rest/model";

@Injectable()
export class BudgetItemMapper {
  constructor(
    @InjectRepository(DomainBudgetItem)
    private readonly budgetItemRepository: Repository<DomainBudgetItem>
  ) {}

  toRestList(items: DomainBudgetItem[]): RestBudgetItem[] {
    return items.map((item) => this.toRest(item));
  }

  toRest(item: DomainBudgetItem): RestBudgetItem {
    const { budget, ...restItem } = item;
    return { ...restItem, budgetId: budget.id };
  }

  toDomainList(
    restItems: RestBudgetItem[],
    budgets: Budget[]
  ): DomainBudgetItem[] {
    return restItems.map((restItem) => this.toDomain(restItem, budgets));
  }

  // The body is an array, which the ValidationPipe lets through unchecked.
  toDomain(restItem: RestBudgetItem, budgets: Budget[]): DomainBudgetItem {
    const { budgetId, ...fields } = restItem;
    const priority = restItem.priority ?? "NORMAL";

    if (!BUDGET_ITEM_TYPES.includes(restItem.type)) {
      throw new BadRequestException(`Invalid budget item type`);
    }
    if (!BUDGET_ITEM_PRIORITIES.includes(priority)) {
      throw new BadRequestException(`Invalid budget item priority`);
    }
    if (!(Number(restItem.amount) >= 0)) {
      throw new BadRequestException(`Invalid budget item amount`);
    }

    return this.budgetItemRepository.create({
      ...fields,
      priority,
      icon: restItem.icon ?? null,
      checkedAt: restItem.checkedAt ?? null,
      budget: budgets.find((budget) => budget.id === budgetId)!,
    });
  }
}
