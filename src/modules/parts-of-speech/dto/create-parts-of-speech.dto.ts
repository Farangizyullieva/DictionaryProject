import {
  IsString,
  IsInt,
  IsOptional,
  MaxLength,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreatePartsOfSpeechDto {
  @Type(() => Number)
  @IsInt()
  language_id!: number;

  @IsString()
  @MaxLength(64)
  title!: string;

  @IsOptional()
  @IsString()
  @MaxLength(16)
  short_title?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  position?: number;
}