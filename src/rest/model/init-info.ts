import { ApiProperty } from "@nestjs/swagger";
import { Wallet } from "./wallet";
import { Transaction } from "./transaction";
import { Project } from "./project";
import { ProjectItem } from "./project-item";
import { Label } from "./label";
import { RecurringTransaction } from "./recurring-transaction";
import { RecurringTransactionOccurrence } from "./recurring-transaction-occurrence";

import { Budget } from "./budget";
import { BudgetItem } from "./budget-item";

export class InitInfo {
  @ApiProperty({ type: Wallet, isArray: true })
  wallets: Wallet[];

  @ApiProperty({ type: Transaction, isArray: true })
  transactions: Transaction[];

  @ApiProperty({ type: Project, isArray: true })
  projects: Project[];

  @ApiProperty({ type: ProjectItem, isArray: true })
  projectItems: ProjectItem[];

  @ApiProperty({ type: Label, isArray: true })
  labels: Label[];

  // Sixth and last stage of the pull-sync walk: appended after labels so
  // every existing offset computation for the first five stages is unchanged.
  @ApiProperty({ type: RecurringTransaction, isArray: true })
  recurringTransactions: RecurringTransaction[];

  // Seventh stage, appended after recurringTransactions the same way.
  @ApiProperty({ type: RecurringTransactionOccurrence, isArray: true })
  recurringTransactionOccurrences: RecurringTransactionOccurrence[];

  // Eighth and ninth stages. They must stay after everything older clients
  // know about: to them a page holding only budgets is empty, the end.
  @ApiProperty({ type: Budget, isArray: true })
  budgets: Budget[];

  @ApiProperty({ type: BudgetItem, isArray: true })
  budgetItems: BudgetItem[];
}
