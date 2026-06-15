import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCustomerDto } from '../dto/create-customer.dto';
import { UpdateCustomerDto } from '../dto/update-customer.dto';
import { Customer } from '../entities/customer.entity';
import { CustomerFactory } from '../factories/customer.factory';

@Injectable()
export class CustomersRepository {
  private customers: Customer[] = Array.from({ length: 100 }, (_, i) => {
    const id = i + 1;

    return {
      id,
      firstName: `Ime${id}`,
      lastName: `Priimek${id}`,
      email: `uporabnik${id}@example.com`,
      createdAt: `2026-04-${String((id % 28) + 1).padStart(2, '0')}T10:00:00.000Z`,
    };
  });

  private nextId = 101;

  constructor(private readonly customerFactory: CustomerFactory) {}

  findAll(): Customer[] {
    return this.customers;
  }

  findOne(id: number): Customer {
    const customer = this.customers.find((item) => item.id === id);

    if (!customer) {
      throw new NotFoundException('Customer not found');
    }

    return customer;
  }

  search(query: string): Customer[] {
    const normalizedQuery = query.toLowerCase();

    return this.customers.filter((customer) =>
      [
        String(customer.id),
        customer.firstName,
        customer.lastName,
        customer.email,
      ].some((value) => value.toLowerCase().includes(normalizedQuery)),
    );
  }

  sortByDate(): Customer[] {
    return [...this.customers].sort(
      (first, second) =>
        new Date(second.createdAt).getTime() -
        new Date(first.createdAt).getTime(),
    );
  }

  filterByMonth(month: number, year: number): Customer[] {
    return this.customers.filter((customer) => {
      const createdAt = new Date(customer.createdAt);

      return (
        createdAt.getUTCMonth() + 1 === month &&
        createdAt.getUTCFullYear() === year
      );
    });
  }

  create(data: CreateCustomerDto): Customer {
    const customer = this.customerFactory.create(this.nextId, data);

    this.nextId += 1;
    this.customers.push(customer);

    return customer;
  }

  update(id: number, data: UpdateCustomerDto): Customer {
    const customer = this.findOne(id);
    Object.assign(customer, data);

    return customer;
  }

  remove(id: number): Customer {
    const customer = this.findOne(id);
    this.customers = this.customers.filter((item) => item.id !== id);

    return customer;
  }
}
