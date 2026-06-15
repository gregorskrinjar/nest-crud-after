import { Module } from '@nestjs/common';
import { NotesModule } from '../notes/notes.module';
import { VehiclesModule } from '../vehicles/vehicles.module';
import { CustomersDetailsController } from './customers-details.controller';
import { CustomersController } from './customers.controller';
import { CustomersFacade } from './customers.facade';
import { CustomersService } from './customers.service';
import { CustomerFactory } from './factories/customer.factory';
import { CustomerMapper } from './mappers/customer.mapper';
import { CustomersRepository } from './repositories/customers.repository';

@Module({
  imports: [VehiclesModule, NotesModule],
  controllers: [CustomersController, CustomersDetailsController],
  providers: [
    CustomersService,
    CustomersFacade,
    CustomersRepository,
    CustomerFactory,
    CustomerMapper,
  ],
  exports: [CustomersService],
})
export class CustomersModule {}
