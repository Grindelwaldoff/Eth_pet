import {
  Inject,
  Injectable,
  NotFoundException,
  ServiceUnavailableException,
} from '@nestjs/common';
import Web3 from 'web3';
import { EvmBlockDto, EvmTransactionDto } from '../../dto';

@Injectable()
export class Web3Service {
  constructor(
    @Inject('Web3')
    private readonly web3: Web3,
  ) {}

  async getBlockByNumber(blockNumber: number): Promise<EvmBlockDto> {
    try {
      const block = await this.web3.eth.getBlock(blockNumber, false);

      return {
        height: Number(block.number),
        hash: block.hash ?? '',
        parentHash: block.parentHash,
        gasLimit: block.gasLimit.toString(),
        gasUsed: block.gasUsed.toString(),
        size: block.size?.toString() ?? '0',
      };
    } catch (error) {
      if (error instanceof Error && error.message.includes('block pruned')) {
        throw new ServiceUnavailableException(
          `Block ${blockNumber} is pruned on the configured RPC node`,
        );
      } else {
        throw new NotFoundException(
          `Block with height ${blockNumber} not found log: ${error}`,
        );
      }
    }
  }
  async getTransactionByHash(hash: string): Promise<EvmTransactionDto> {
    try {
      console.log(await this.web3.eth.getTransactionFromBlock(174968083, 1));
      const transaction = await this.web3.eth.getTransaction(hash);
      return {
        hash: transaction.hash ?? '',
        to: transaction.to ?? null,
        from: transaction.from,
        value: transaction.value.toString(),
        input: transaction.input,
        maxFeePerGas: transaction.maxFeePerGas?.toString() ?? null,
        maxPriorityFeePerGas:
          transaction.maxPriorityFeePerGas?.toString() ?? null,
        gasPrice: transaction.gasPrice?.toString() ?? null,
      };
    } catch (error) {
      throw new ServiceUnavailableException(
        `Unable to retrieve transaction ${hash} log: ${error}`,
      );
    }
  }
}
