import { Injectable } from '@nestjs/common';
import { CreateVehicleDto } from '../dto/create-vehicle.dto';
import { Vehicle } from '../entities/vehicle.entity';

@Injectable()
export class VehicleFactory {
  create(id: number, data: CreateVehicleDto): Vehicle {
    return {
      id,
      customerId: data.customerId,
      brand: data.brand,
      model: data.model,
      vin: data.vin,
      registrationNumber: data.registrationNumber,
      vehicleType: data.vehicleType,
      year: data.year,
      createdAt: data.createdAt ?? new Date().toISOString(),
    };
  }
}
