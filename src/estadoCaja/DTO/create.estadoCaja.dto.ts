import { ApiProperty } from "@nestjs/swagger";
import { IsInt, IsNotEmpty, MinLength } from 'class-validator'

export class CreateEstadoCajaDto {
   
  @ApiProperty({ example: 2 })
  @IsInt({ message: 'Se esperaba un número entero' })
  @IsNotEmpty({ message: 'Este campo es obligatorio' })
  idUsuario: number;

  @ApiProperty({ example: 150000 })
  @IsInt({ message: 'Se esperaba un número entero' })
  @IsNotEmpty({ message: 'Este campo es obligatorio' })
  @MinLength(0, { message: 'El monto de apertura no puede ser negativo' })
  montoApertura: number;
}