import { ApiProperty } from "@nestjs/swagger";

export class Budget {
  @ApiProperty({ format: "uuid" })
  id: string;

  @ApiProperty({ example: "Budget January 2027" })
  name: string;

  @ApiProperty({ format: "date-time", required: false })
  finishedAt?: string;

  @ApiProperty({ format: "date-time" })
  createdAt: string;

  @ApiProperty({ format: "date-time" })
  updatedAt: string;

  @ApiProperty({ format: "date-time", required: false })
  deletedAt?: string;
}
