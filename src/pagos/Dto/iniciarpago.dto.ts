import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsPositive } from 'class-validator';

export class IniciarPagoDto {
  @ApiProperty({ example: 2, description: 'ID de la VentaWeb a pagar' })
  @IsInt()
  @IsPositive()
  ventaWebId: number;
}
