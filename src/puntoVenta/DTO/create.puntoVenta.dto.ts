import { ApiProperty } from '@nestjs/swagger';
import { MetodoPago } from '../../../generated/prisma/enums.js';
import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsPositive,
  IsString,
  ValidateNested,
} from 'class-validator';


export class DetalleVentaItemDto {
  @ApiProperty({ example: 1, description: 'ID del registro en Inventario' })
  @IsInt({ message: 'El ID de inventario debe ser un número entero' })
  @IsPositive({ message: 'El ID de inventario debe ser positivo' })
  @IsNotEmpty({ message: 'El ID de inventario es obligatorio' })
  idInventario: number;

  @ApiProperty({ example: 2, description: 'Cantidad de prendas vendidas' })
  @IsInt({ message: 'La cantidad debe ser un número entero' })
  @IsPositive({ message: 'La cantidad debe ser al menos 1' })
  @IsNotEmpty({ message: 'La cantidad es obligatoria' })
  cantidad: number;
}

export class CreatePuntoVentaDto {
  @ApiProperty({ example: 2, description: 'ID del cajero o vendedor que realiza la venta' })
  @IsInt({ message: 'Se esperaba un número entero' })
  @IsPositive({ message: 'El ID de usuario debe ser positivo' })
  @IsNotEmpty({ message: 'Este campo es obligatorio' })
  idUsuario: number;

  @ApiProperty({ example: '1020304050', description: 'Cédula o documento del cliente' })
  @IsString({ message: 'La cédula debe ser texto' })
  @IsNotEmpty({ message: 'La cédula del cliente es obligatoria' })
  CiCliente: string;

  @ApiProperty({ enum: MetodoPago, example: 'EFECTIVO', description: 'Método de pago' })
  @IsEnum(MetodoPago, { message: 'Método de pago no válido (EFECTIVO, TARJETA, TRANSFERENCIA)' })
  @IsNotEmpty({ message: 'El método de pago es obligatorio' })
  metodo_de_pago: MetodoPago;

  @ApiProperty({
    type: [DetalleVentaItemDto],
    description: 'Lista de productos incluidos en la venta',
  })
  @IsArray({ message: 'Los detalles deben ser un arreglo' })
  @ArrayMinSize(1, { message: 'La venta debe tener al menos un producto' })
  @ValidateNested({ each: true })
  @Type(() => DetalleVentaItemDto)
  detalles: DetalleVentaItemDto[];
}
