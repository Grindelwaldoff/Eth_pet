import { ApiProperty } from '@nestjs/swagger';
import { createHashParamDto } from '../../../common/dto/hash-param.dto';
import { HEX_WITH_PREFIX_PATTERN } from '../../../common/constants/hash-patterns';

const BaseEvmTransactionParamsDto = createHashParamDto({
  description: 'Transaction hash',
  example: '0x2fc3486bf02326cb53b41365475dd155b9158ad188de03afcd9bd98db3501702',
  length: 66,
  pattern: HEX_WITH_PREFIX_PATTERN,
  message: 'hash must be a 0x-prefixed hexadecimal string',
});

export class EvmTransactionParamsDto extends BaseEvmTransactionParamsDto {}

export class EvmTransactionDto {
  @ApiProperty({ description: 'Transaction hash' })
  hash!: string;

  @ApiProperty({ description: 'Recipient address', nullable: true })
  to!: string | null;

  @ApiProperty({ description: 'Sender address' })
  from!: string;

  @ApiProperty({
    description: 'Transferred value in wei',
    example: '1000000000000000000',
  })
  value!: string;

  @ApiProperty({ description: 'Transaction input data', example: '0x' })
  input!: string;

  @ApiProperty({ description: 'Maximum fee per gas', nullable: true })
  maxFeePerGas!: string | null;

  @ApiProperty({ description: 'Maximum priority fee per gas', nullable: true })
  maxPriorityFeePerGas!: string | null;

  @ApiProperty({ description: 'Effective gas price', nullable: true })
  gasPrice!: string | null;
}
