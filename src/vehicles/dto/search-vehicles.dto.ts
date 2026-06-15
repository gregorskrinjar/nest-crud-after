import { IsNotEmpty, IsString } from 'class-validator';

export class SearchVehiclesDto {
  @IsString()
  @IsNotEmpty()
  query: string;
}
