import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsPositive } from 'class-validator';

export class CreateEstadoCajaDto {
  @ApiProperty({ example: 2, description: 'ID del cajero que abre la caja' })
  @IsInt({ message: 'Se esperaba un número entero' })
  @IsPositive({ message: 'El ID de usuario debe ser un número positivo' })
  @IsNotEmpty({ message: 'Este campo es obligatorio' })
  idUsuario: number;
}
