import { Body, Controller, Get, Param, Put } from "@nestjs/common";
import { ApiBody, ApiTags } from "@nestjs/swagger";
import { ApiPagination, ApiRequiredSpec } from "@wallio/rest/swagger/decorator";
import { BudgetService } from "@wallio/services";
import { Budget as RestBudget } from "@wallio/rest/model";
import { BudgetMapper } from "@wallio/rest/mapper";
import { Authenticated } from "@wallio/auth/decorator";
import { AuthenticatedUser } from "@wallio/auth/decorator/retriever";
import { User } from "@wallio/entities";
import { Pagination, PaginationParams } from "../decorator";

@Controller()
@ApiTags("Budgets")
export class BudgetController {
  constructor(
    private readonly budgetService: BudgetService,
    private readonly budgetMapper: BudgetMapper
  ) {}

  @Put("/users/:userId/budgets")
  @ApiBody({ type: [RestBudget] })
  @Authenticated({ selfMatcher: "userId" })
  @ApiRequiredSpec({ operationId: "saveAllBudgets", type: [RestBudget] })
  async saveAllBudgets(
    @Param("userId") _userId: string,
    @AuthenticatedUser() user: User,
    @Body() budgets: RestBudget[]
  ): Promise<RestBudget[]> {
    const saved = await this.budgetService.saveAll(
      user.id,
      this.budgetMapper.toDomainList(budgets, user)
    );
    return this.budgetMapper.toRestList(saved);
  }

  @Get("/users/:userId/budgets")
  @Authenticated({ selfMatcher: "userId" })
  @ApiPagination()
  @ApiRequiredSpec({ operationId: "getBudgetsByUserId", type: [RestBudget] })
  async getBudgetsByUserId(
    @Param("userId") userId: string,
    @Pagination() pagination: PaginationParams
  ): Promise<RestBudget[]> {
    const budgets = await this.budgetService.findAll(pagination, {
      user: { id: userId },
    });
    return this.budgetMapper.toRestList(budgets);
  }
}
