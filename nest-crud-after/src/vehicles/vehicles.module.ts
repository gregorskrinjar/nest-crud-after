import { Module } from '@nestjs/common';
import { VehicleFactory } from './factories/vehicle.factory';
import { VehicleMapper } from './mappers/vehicle.mapper';
import { VehiclesRepository } from './repositories/vehicles.repository';
import { VehiclesController } from './vehicles.controller';
import { VehiclesService } from './vehicles.service';

@Module({
  controllers: [VehiclesController],
  providers: [
    VehiclesService,
    VehiclesRepository,
    VehicleFactory,
    VehicleMapper,
  ],
  exports: [VehiclesService],
})
export class VehiclesModule {}
