import { Injectable } from '@nestjs/common';
import { Vehicle } from '../entities/vehicle.entity';

export interface VehicleResponse {
  id: number;
  customerId: number;
  brand: string;
  model: string;
  vin: string;
  registrationNumber: string;
  vehicleType: string;
  year: number;
  createdAt: string;
}

@Injectable()
export class VehicleMapper {
  toResponse(vehicle: Vehicle): VehicleResponse {
    return {
      id: vehicle.id,
      customerId: vehicle.customerId,
      brand: vehicle.brand,
      model: vehicle.model,
      vin: vehicle.vin,
      registrationNumber: vehicle.registrationNumber,
      vehicleType: vehicle.vehicleType,
      year: vehicle.year,
      createdAt: vehicle.createdAt,
    };
  }

  toResponseList(vehicles: Vehicle[]): VehicleResponse[] {
    return vehicles.map((vehicle) => this.toResponse(vehicle));
  }
}
