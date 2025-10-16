import {
  IsString,
  IsNotEmpty,
  IsDateString,
  IsBooleanString,
  IsOptional,
} from 'class-validator';

export class SearchHotelDto {
  @IsString()
  @IsNotEmpty()
  destination: string;

  @IsDateString()
  @IsNotEmpty()
  date: string;

  @IsOptional()
  @IsBooleanString()
  lateCheckIn: string;
}
