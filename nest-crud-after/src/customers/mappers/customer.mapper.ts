import { Injectable } from '@nestjs/common';
import { Customer } from '../entities/customer.entity';

export interface CustomerResponse {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  createdAt: string;
}

@Injectable()
export class CustomerMapper {
  toResponse(customer: Customer): CustomerResponse {
    return {
      id: customer.id,
      firstName: customer.firstName,
      lastName: customer.lastName,
      email: customer.email,
      createdAt: customer.createdAt,
    };
  }

  toResponseList(customers: Customer[]): CustomerResponse[] {
    return customers.map((customer) => this.toResponse(customer));
  }
}
