import {
  Index,
  Column,
  Entity,
  ManyToOne,
  OneToMany,
  CreateDateColumn,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  DeleteDateColumn,
} from "typeorm";
import { User } from "./user.entity";
import { BudgetItem } from "./budget-item.entity";

// A financial plan: it is linked to no wallet and no transaction.
@Entity({ name: "budgets" })
export class Budget {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column()
  name: string;

  @Column({ name: "finished_at", type: "timestamptz", nullable: true })
  finishedAt?: string;

  @Index()
  @ManyToOne(() => User, {
    eager: true,
    nullable: false,
    onDelete: "CASCADE",
  })
  user: User;

  @OneToMany(() => BudgetItem, (item) => item.budget)
  items: BudgetItem[];

  @CreateDateColumn({ name: "created_at" })
  createdAt: string;

  @UpdateDateColumn({ name: "updated_at" })
  updatedAt: string;

  @DeleteDateColumn({ name: "deleted_at" })
  deletedAt?: string;
}
