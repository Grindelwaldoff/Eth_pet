import { Injectable, NotImplementedException } from '@nestjs/common';
import { CosmosBlockDto } from './dto/block.dto';
import { CosmosTransactionDto } from './dto/transaction.dto';

@Injectable()
export class CosmosService {
  getBlockByHeight(height: number): Promise<CosmosBlockDto> {
    void height;
    return Promise.reject(
      new NotImplementedException('Implement Cosmos block retrieval logic'),
    );
  }

  getTransactionByHash(hash: string): Promise<CosmosTransactionDto> {
    void hash;
    return Promise.reject(
      new NotImplementedException(
        'Implement Cosmos transaction retrieval logic',
      ),
    );
  }
}
