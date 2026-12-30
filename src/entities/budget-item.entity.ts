import {
  Index,
  Column,
  Entity,
  ManyToOne,
  CreateDateColumn,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  DeleteDateColumn,
} from "typeorm";
import { Budget } from "./budget.entity";

// CREDIT is money the budget can count on, DEBIT what it is meant for.
export const BUDGET_ITEM_TYPES = ["CREDIT", "DEBIT"] as const;
export const BUDGET_ITEM_PRIORITIES = [
  "MANDATORY",
  "IMPORTANT",
  "NORMAL",
  "OPTIONAL",
] as const;

export type BudgetItemType = (typeof BUDGET_ITEM_TYPES)[number];
export type BudgetItemPriority = (typeof BUDGET_ITEM_PRIORITIES)[number];

@Entity({ name: "budget_items" })
export class BudgetItem {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column()
  description: string;

  @Column({ type: "decimal", precision: 12, scale: 2 })
  amount: string;

  @Column({ type: "varchar" })
  type: BudgetItemType;

  @Column({ type: "varchar", default: "NORMAL" })
  priority: BudgetItemPriority;

  @Column({ nullable: true })
  icon?: string;

  // Ticked by hand: received for a credit, paid for a debit.
  @Column({ name: "checked_at", type: "timestamptz", nullable: true })
  checkedAt?: string;

  @Index()
  @ManyToOne(() => Budget, {
    eager: false,
    nullable: false,
    onDelete: "CASCADE",
  })
  budget: Budget;

  @CreateDateColumn({ name: "created_at" })
  createdAt: string;

  @UpdateDateColumn({ name: "updated_at" })
  updatedAt: string;

  @DeleteDateColumn({ name: "deleted_at" })
  deletedAt?: string;
}
