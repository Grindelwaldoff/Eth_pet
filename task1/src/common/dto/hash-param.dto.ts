import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, Length, Matches } from 'class-validator';

export interface HashParamConfig {
  description: string;
  example: string;
  length: number;
  pattern: RegExp;
  message: string;
}

export function createHashParamDto(config: HashParamConfig) {
  class HashParamDto {
    @ApiProperty({
      description: config.description,
      example: config.example,
      minLength: config.length,
      maxLength: config.length,
    })
    @IsString()
    @IsNotEmpty()
    @Length(config.length, config.length)
    @Matches(config.pattern, { message: config.message })
    hash!: string;
  }

  return HashParamDto;
}
