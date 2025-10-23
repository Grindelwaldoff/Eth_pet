import { Controller, Get, Param } from '@nestjs/common';
import {
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { EvmService } from './evm.service';
import {
  EvmBlockDto,
  EvmBlockParamsDto,
  EvmTransactionDto,
  EvmTransactionParamsDto,
} from './dto';

@ApiTags('EVM')
@Controller('evm')
export class EvmController {
  constructor(private readonly evmService: EvmService) {}

  @Get('block/:height')
  @ApiOperation({ summary: 'Get Ethereum block by height' })
  @ApiParam({ name: 'height', type: Number, description: 'Block height' })
  @ApiOkResponse({ type: EvmBlockDto })
  getBlockByHeight(@Param() params: EvmBlockParamsDto): Promise<EvmBlockDto> {
    return this.evmService.getBlockByHeight(params.height);
  }

  @Get('transactions/:hash')
  @ApiOperation({ summary: 'Get Ethereum transaction by hash' })
  @ApiParam({ name: 'hash', description: 'Transaction hash', type: String })
  @ApiOkResponse({ type: EvmTransactionDto })
  getTransactionByHash(
    @Param() params: EvmTransactionParamsDto,
  ): Promise<EvmTransactionDto> {
    return this.evmService.getTransactionByHash(params.hash);
  }
}
