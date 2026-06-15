import { Injectable } from '@nestjs/common';
import { CreateVehicleDto } from './dto/create-vehicle.dto';
import { SearchVehiclesDto } from './dto/search-vehicles.dto';
import { UpdateVehicleDto } from './dto/update-vehicle.dto';
import { VehicleMapper, VehicleResponse } from './mappers/vehicle.mapper';
import { VehiclesRepository } from './repositories/vehicles.repository';

@Injectable()
export class VehiclesService {
  constructor(
    private readonly vehiclesRepository: VehiclesRepository,
    private readonly vehicleMapper: VehicleMapper,
  ) {}

  findAll(): VehicleResponse[] {
    return this.vehicleMapper.toResponseList(
      this.vehiclesRepository.findAll(),
    );
  }

  findOne(id: number): VehicleResponse {
    return this.vehicleMapper.toResponse(this.vehiclesRepository.findOne(id));
  }

  findByCustomerId(customerId: number): VehicleResponse[] {
    return this.vehicleMapper.toResponseList(
      this.vehiclesRepository.findByCustomerId(customerId),
    );
  }

  search(data: SearchVehiclesDto): VehicleResponse[] {
    return this.vehicleMapper.toResponseList(
      this.vehiclesRepository.search(data.query),
    );
  }

  create(data: CreateVehicleDto): VehicleResponse {
    return this.vehicleMapper.toResponse(
      this.vehiclesRepository.create(data),
    );
  }

  update(id: number, data: UpdateVehicleDto): VehicleResponse {
    return this.vehicleMapper.toResponse(
      this.vehiclesRepository.update(id, data),
    );
  }

  remove(id: number): VehicleResponse {
    return this.vehicleMapper.toResponse(
      this.vehiclesRepository.remove(id),
    );
  }
}
