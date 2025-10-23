import { Injectable } from '@nestjs/common';
import { EvmBlockDto } from './dto/block.dto';
import { EvmTransactionDto } from './dto/transaction.dto';
import { Web3Service } from './utils/web3/web3.service';

@Injectable()
export class EvmService {
  constructor(private readonly web3Service: Web3Service) {}
  public async getBlockByHeight(height: number): Promise<EvmBlockDto> {
    return await this.web3Service.getBlockByNumber(height);
  }

  public async getTransactionByHash(hash: string): Promise<EvmTransactionDto> {
    return await this.web3Service.getTransactionByHash(hash);
  }
}
