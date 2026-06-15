import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateVehicleDto } from '../dto/create-vehicle.dto';
import { UpdateVehicleDto } from '../dto/update-vehicle.dto';
import { Vehicle } from '../entities/vehicle.entity';
import { VehicleFactory } from '../factories/vehicle.factory';

const brands = [
  'Volkswagen',
  'BMW',
  'Audi',
  'Mercedes-Benz',
  'Renault',
  'Peugeot',
  'Ford',
  'Toyota',
  'Hyundai',
  'Škoda',
];

const models = [
  'Golf',
  '320d',
  'A4',
  'C220',
  'Megane',
  '308',
  'Focus',
  'Corolla',
  'i30',
  'Octavia',
];

const vehicleTypes = ['Hatchback', 'Sedan', 'Combi', 'SUV'];

@Injectable()
export class VehiclesRepository {
  private vehicles: Vehicle[] = Array.from({ length: 100 }, (_, i) => {
    const id = i + 1;
    const index = i % brands.length;

    return {
      id,
      customerId: id,
      brand: brands[index],
      model: `${models[index]} ${id}`,
      vin: `VIN${String(id).padStart(14, '0')}`,
      registrationNumber: `MB-${String(id).padStart(3, '0')}`,
      vehicleType: vehicleTypes[i % vehicleTypes.length],
      year: 2010 + (i % 15),
      createdAt: `2026-04-${String((id % 28) + 1).padStart(2, '0')}T10:15:00.000Z`,
    };
  });

  private nextId = 101;

  constructor(private readonly vehicleFactory: VehicleFactory) {}

  findAll(): Vehicle[] {
    return this.vehicles;
  }

  findOne(id: number): Vehicle {
    const vehicle = this.vehicles.find((item) => item.id === id);

    if (!vehicle) {
      throw new NotFoundException('Vehicle not found');
    }

    return vehicle;
  }

  findByCustomerId(customerId: number): Vehicle[] {
    return this.vehicles.filter((item) => item.customerId === customerId);
  }

  search(query: string): Vehicle[] {
    const normalizedQuery = query.toLowerCase();

    return this.vehicles.filter((vehicle) =>
      [
        String(vehicle.id),
        String(vehicle.customerId),
        vehicle.brand,
        vehicle.model,
        vehicle.vin,
        vehicle.registrationNumber,
        vehicle.vehicleType,
        String(vehicle.year),
      ].some((value) => value.toLowerCase().includes(normalizedQuery)),
    );
  }

  create(data: CreateVehicleDto): Vehicle {
    const vehicle = this.vehicleFactory.create(this.nextId, data);

    this.nextId += 1;
    this.vehicles.push(vehicle);

    return vehicle;
  }

  update(id: number, data: UpdateVehicleDto): Vehicle {
    const vehicle = this.findOne(id);
    Object.assign(vehicle, data);

    return vehicle;
  }

  remove(id: number): Vehicle {
    const vehicle = this.findOne(id);
    this.vehicles = this.vehicles.filter((item) => item.id !== id);

    return vehicle;
  }
}
