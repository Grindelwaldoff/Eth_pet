import { ApiProperty } from '@nestjs/swagger';
import { createHashParamDto } from '../../../common/dto/hash-param.dto';
import { HEX_PATTERN } from '../../../common/constants/hash-patterns';

const BaseCosmosTransactionParamsDto = createHashParamDto({
  description: 'Transaction hash',
  example: 'C5A8E57BDFAF3A1D2E7F98D6C4B3210A1234567890ABCDEF1234567890ABCDE0',
  length: 64,
  pattern: HEX_PATTERN,
  message: 'hash must be a hexadecimal string',
});

export class CosmosTransactionParamsDto extends BaseCosmosTransactionParamsDto {}

export class CosmosTransactionDto {
  @ApiProperty({ description: 'Transaction hash' })
  hash!: string;

  @ApiProperty({ description: 'Block height the transaction was included in' })
  height!: number;

  @ApiProperty({
    description: 'Time when the transaction was included',
    example: '2023-05-15T12:34:56.789Z',
  })
  time!: string;

  @ApiProperty({
    description: 'Gas used by the transaction',
    example: '200000',
  })
  gasUsed!: string;

  @ApiProperty({
    description: 'Gas wanted by the transaction',
    example: '250000',
  })
  gasWanted!: string;

  @ApiProperty({
    description: 'Fee associated with the transaction',
    example: '500uatom',
  })
  fee!: string;

  @ApiProperty({
    description: 'Transaction sender address',
    example: 'cosmos1abc123',
  })
  sender!: string;
}
