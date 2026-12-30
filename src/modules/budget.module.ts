import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Budget, BudgetItem } from "@wallio/entities";
import { BudgetMapper, BudgetItemMapper } from "@wallio/rest/mapper";
import { BudgetService, BudgetItemService } from "@wallio/services";
import {
  BudgetController,
  BudgetItemController,
} from "@wallio/rest/controller";

@Module({
  imports: [TypeOrmModule.forFeature([Budget, BudgetItem])],
  controllers: [BudgetController, BudgetItemController],
  providers: [BudgetService, BudgetItemService, BudgetMapper, BudgetItemMapper],
  exports: [BudgetService, BudgetItemService, BudgetMapper, BudgetItemMapper],
})
export class BudgetModule {}
