import { ApiProperty } from "@nestjs/swagger";
import {
  BUDGET_ITEM_PRIORITIES,
  BUDGET_ITEM_TYPES,
  BudgetItemPriority,
  BudgetItemType,
} from "@wallio/entities";

export class BudgetItem {
  @ApiProperty({ format: "uuid" })
  id: string;

  @ApiProperty({ format: "uuid" })
  budgetId: string;

  @ApiProperty()
  description: string;

  @ApiProperty({ example: "150.50" })
  amount: string;

  @ApiProperty({ enum: BUDGET_ITEM_TYPES })
  type: BudgetItemType;

  @ApiProperty({ enum: BUDGET_ITEM_PRIORITIES, required: false })
  priority?: BudgetItemPriority;

  @ApiProperty({ required: false })
  icon?: string;

  @ApiProperty({ format: "date-time", required: false })
  checkedAt?: string;

  @ApiProperty({ format: "date-time" })
  createdAt: string;

  @ApiProperty({ format: "date-time" })
  updatedAt: string;

  @ApiProperty({ format: "date-time", required: false })
  deletedAt?: string;
}
