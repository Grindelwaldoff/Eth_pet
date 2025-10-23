import { Controller, Get, Param } from '@nestjs/common';
import {
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { CosmosService } from './cosmos.service';
import {
  CosmosBlockDto,
  CosmosBlockParamsDto,
  CosmosTransactionDto,
  CosmosTransactionParamsDto,
} from './dto';

@ApiTags('Cosmos')
@Controller('cosmos')
export class CosmosController {
  constructor(private readonly cosmosService: CosmosService) {}

  @Get('block/:height')
  @ApiOperation({ summary: 'Get block by height' })
  @ApiParam({ name: 'height', type: Number, description: 'Block height' })
  @ApiOkResponse({ type: CosmosBlockDto })
  getBlockByHeight(
    @Param() params: CosmosBlockParamsDto,
  ): Promise<CosmosBlockDto> {
    return this.cosmosService.getBlockByHeight(params.height);
  }

  @Get('transactions/:hash')
  @ApiOperation({ summary: 'Get transaction by hash' })
  @ApiParam({ name: 'hash', description: 'Transaction hash', type: String })
  @ApiOkResponse({ type: CosmosTransactionDto })
  getTransactionByHash(
    @Param() params: CosmosTransactionParamsDto,
  ): Promise<CosmosTransactionDto> {
    return this.cosmosService.getTransactionByHash(params.hash);
  }
}
