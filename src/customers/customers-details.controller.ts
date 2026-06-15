import { Controller, Get } from '@nestjs/common';
import { CustomersFacade } from './customers.facade';

@Controller()
export class CustomersDetailsController {
  constructor(private readonly customersFacade: CustomersFacade) {}

  @Get('customers-with-details')
  findAllWithDetails() {
    return this.customersFacade.findAllCustomerDetails();
  }
}
