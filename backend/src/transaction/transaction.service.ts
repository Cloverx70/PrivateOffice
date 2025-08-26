import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { transaction } from 'src/database/entities/transaction.entity';
import { Repository } from 'typeorm';
import { addNewTransactionDto } from './dtos/addNewTransaction.dto';
import { generateCustomId } from 'src/utils/functions/generateCustomId';

@Injectable()
export class TransactionService {
  constructor(
    @InjectRepository(transaction)
    private readonly TransactionRepo: Repository<transaction>,
  ) {}

  async addNewTransaction(
    NewTransactionDto: addNewTransactionDto,
  ): Promise<{ message: string; code: 200 }> {
    try {
      const NewTransaction = this.TransactionRepo.create(NewTransactionDto);

      if (!NewTransaction || Object.keys(NewTransaction).length === 0)
        throw new BadRequestException('error creating transaction');

      await this.TransactionRepo.save({
        ...NewTransaction,
        Id: generateCustomId(),
      });

      return {
        message: 'transaction created successfully',
        code: 200,
      };
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }

  async getTransactionsBySearch(pattern: string): Promise<transaction[]> {
    try {
      const queryBuilder =
        this.TransactionRepo.createQueryBuilder('transaction');

      if (pattern !== 'all') {
        queryBuilder.where('transaction.TransactionNote LIKE :pattern', {
          pattern: `%${pattern}%`,
        });

        const transactions = await queryBuilder.getMany();

        const regex = new RegExp(pattern, 'i');
        const filtered = transactions.filter((transaction) =>
          regex.test(transaction.TransactionNote),
        );

        return filtered || [];
      }

      const transactions = await queryBuilder.getMany();

      return transactions;
    } catch (error) {
      if (error instanceof NotFoundException)
        throw new NotFoundException(error.message);
      else throw new BadRequestException(error.message);
    }
  }
}
