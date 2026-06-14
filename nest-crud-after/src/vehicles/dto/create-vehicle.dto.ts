import { Type } from 'class-transformer';
import {
  IsInt,
  IsISO8601,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class CreateVehicleDto {
  @Type(() => Number)
  @IsInt()
  customerId: number;

  @IsString()
  brand: string;

  @IsString()
  model: string;

  @IsString()
  vin: string;

  @IsString()
  registrationNumber: string;

  @IsString()
  vehicleType: string;

  @Type(() => Number)
  @IsInt()
  @Min(1886)
  year: number;

  @IsOptional()
  @IsISO8601()
  createdAt?: string;
}
