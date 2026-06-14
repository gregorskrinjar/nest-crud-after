import { Module } from '@nestjs/common';
import { CustomersModule } from './customers/customers.module';
import { NotesModule } from './notes/notes.module';
import { VehiclesModule } from './vehicles/vehicles.module';

@Module({
  imports: [CustomersModule, VehiclesModule, NotesModule],
})
export class AppModule {}
