import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, Min } from 'class-validator';

export class UpdateEstadoCajaDto {
  @ApiProperty({ example: 350000, description: 'Monto físico contado al cierre' })
  @IsInt({ message: 'Se esperaba un número entero' })
  @Min(0, { message: 'El monto de cierre no puede ser negativo' })
  @IsNotEmpty({ message: 'Este campo es obligatorio' })
  montoCierre: number;
}
