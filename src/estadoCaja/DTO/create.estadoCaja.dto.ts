import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsString,IsOptional } from 'class-validator';

export class CreateEstadoCajaDto {
  @ApiPropertyOptional({
    example: 'Inicio de turno mañana sin novedades',
    description: 'Observaciones opcionales al abrir la caja',
  })
  @IsString({ message: 'Las observaciones deben ser texto' })
  @IsOptional()
  observaciones?: string;
}
