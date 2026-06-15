import { IsNotEmpty, IsString } from 'class-validator';

export class SearchCustomersDto {
  @IsString()
  @IsNotEmpty()
  query: string;
}
