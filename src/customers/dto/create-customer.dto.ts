import { IsEmail, IsISO8601, IsOptional, IsString } from 'class-validator';

export class CreateCustomerDto {
  @IsString()
  firstName: string;

  @IsString()
  lastName: string;

  @IsEmail()
  email: string;

  @IsOptional()
  @IsISO8601()
  createdAt?: string;
}
