import { Injectable } from '@nestjs/common';
import { CreateCustomerDto } from '../dto/create-customer.dto';
import { Customer } from '../entities/customer.entity';

@Injectable()
export class CustomerFactory {
  create(id: number, data: CreateCustomerDto): Customer {
    return {
      id,
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      createdAt: data.createdAt ?? new Date().toISOString(),
    };
  }
}
