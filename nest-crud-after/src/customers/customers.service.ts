import { Injectable } from '@nestjs/common';
import { CreateCustomerDto } from './dto/create-customer.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';
import {
  CustomerMapper,
  CustomerResponse,
} from './mappers/customer.mapper';
import { CustomersRepository } from './repositories/customers.repository';

@Injectable()
export class CustomersService {
  constructor(
    private readonly customersRepository: CustomersRepository,
    private readonly customerMapper: CustomerMapper,
  ) {}

  findAll(): CustomerResponse[] {
    return this.customerMapper.toResponseList(
      this.customersRepository.findAll(),
    );
  }

  findOne(id: number): CustomerResponse {
    return this.customerMapper.toResponse(this.customersRepository.findOne(id));
  }

  create(data: CreateCustomerDto): CustomerResponse {
    return this.customerMapper.toResponse(
      this.customersRepository.create(data),
    );
  }

  update(id: number, data: UpdateCustomerDto): CustomerResponse {
    return this.customerMapper.toResponse(
      this.customersRepository.update(id, data),
    );
  }

  remove(id: number): CustomerResponse {
    return this.customerMapper.toResponse(
      this.customersRepository.remove(id),
    );
  }
}
