import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsPositive, IsString,IsNotEmpty } from 'class-validator';

export class IniciarPagoDto {
  @ApiProperty({ example: 2, description: 'ID de la VentaWeb a pagar' })
  @IsInt()
  @IsPositive()
  ventaWebId: number;

    @ApiProperty({ example: 'Juan Pérez', description: 'Nombre del cliente o titular del pago' })
  @IsString()
  @IsNotEmpty()
  nombre: string;

}
