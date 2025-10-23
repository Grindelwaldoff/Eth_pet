import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, Min } from 'class-validator';

export class CosmosBlockParamsDto {
  @ApiProperty({ description: 'Block height', example: 120394, minimum: 0 })
  @Type(() => Number)
  @IsInt()
  @Min(0)
  height!: number;
}

export class CosmosBlockDto {
  @ApiProperty({ description: 'Block height', example: 120394 })
  height!: number;

  @ApiProperty({
    description: 'Block creation time in RFC 3339 format',
    example: '2023-05-15T12:34:56.789Z',
  })
  time!: string;

  @ApiProperty({ description: 'Block hash', example: 'ABCD1234' })
  hash!: string;

  @ApiProperty({
    description: 'Proposer address',
    example: 'cosmosvalcons1abc123',
  })
  proposedAddress!: string;
}
