import { Module } from '@nestjs/common';
import { EvmController } from './evm.controller';
import { EvmService } from './evm.service';
import { Web3Module } from './utils/web3/web3.module';

@Module({
  imports: [Web3Module],
  controllers: [EvmController],
  providers: [EvmService],
  exports: [EvmService],
})
export class EvmModule {}
