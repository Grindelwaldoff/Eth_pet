import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, Min } from 'class-validator';

export class EvmBlockParamsDto {
  @ApiProperty({ description: 'Block height', example: 174968083, minimum: 0 })
  @Type(() => Number)
  @IsInt()
  @Min(0)
  height!: number;
}

export class EvmBlockDto {
  @ApiProperty({ description: 'Block height', example: 19485931 })
  height!: number;

  @ApiProperty({ description: 'Block hash', example: '0xabc123' })
  hash!: string;

  @ApiProperty({ description: 'Parent block hash', example: '0xdef456' })
  parentHash!: string;

  @ApiProperty({ description: 'Gas limit for the block', example: '30000000' })
  gasLimit!: string;

  @ApiProperty({ description: 'Gas used in the block', example: '29000000' })
  gasUsed!: string;

  @ApiProperty({ description: 'Size of the block in bytes', example: '134217' })
  size!: string;
}
