import { Body, Controller, Get, Param, Put } from "@nestjs/common";
import { ApiBody, ApiTags } from "@nestjs/swagger";
import { ApiPagination, ApiRequiredSpec } from "@wallio/rest/swagger/decorator";
import { BudgetItemService, BudgetService } from "@wallio/services";
import { BudgetItem as RestBudgetItem } from "@wallio/rest/model";
import { BudgetItemMapper } from "@wallio/rest/mapper";
import { Authenticated } from "@wallio/auth/decorator";
import { AuthenticatedUser } from "@wallio/auth/decorator/retriever";
import { User } from "@wallio/entities";
import { Pagination, PaginationParams } from "../decorator";

@Controller()
@ApiTags("BudgetItems")
export class BudgetItemController {
  constructor(
    private readonly budgetService: BudgetService,
    private readonly budgetItemService: BudgetItemService,
    private readonly budgetItemMapper: BudgetItemMapper
  ) {}

  @Put("/users/:userId/budget-items")
  @ApiBody({ type: [RestBudgetItem] })
  @Authenticated({ selfMatcher: "userId" })
  @ApiRequiredSpec({
    operationId: "saveAllBudgetItems",
    type: [RestBudgetItem],
  })
  async saveAllBudgetItems(
    @Param("userId") _userId: string,
    @AuthenticatedUser() user: User,
    @Body() items: RestBudgetItem[]
  ): Promise<RestBudgetItem[]> {
    const budgets = await this.budgetService.findByIds(
      user.id,
      items.map((item) => item.budgetId)
    );
    const saved = await this.budgetItemService.saveAll(
      user.id,
      this.budgetItemMapper.toDomainList(items, budgets)
    );
    return this.budgetItemMapper.toRestList(saved);
  }

  @Get("/users/:userId/budget-items")
  @Authenticated({ selfMatcher: "userId" })
  @ApiPagination()
  @ApiRequiredSpec({
    operationId: "getBudgetItemsByUserId",
    type: [RestBudgetItem],
  })
  async getBudgetItemsByUserId(
    @Param("userId") userId: string,
    @Pagination() pagination: PaginationParams
  ): Promise<RestBudgetItem[]> {
    const items = await this.budgetItemService.findAll(pagination, {
      budget: { user: { id: userId } },
    });
    return this.budgetItemMapper.toRestList(items);
  }
}
