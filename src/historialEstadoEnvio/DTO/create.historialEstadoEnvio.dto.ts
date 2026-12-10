import { ApiProperty } from "@nestjs/swagger";
import { IsDateString, IsEnum, IsInt, IsNotEmpty, IsOptional, IsString } from 'class-validator'
import { EstadoDeEnvio } from "../../../generated/prisma/enums.js";

export class CreateHistorialEstadoEnvioDto{

    @ApiProperty({example: 1})
    @IsInt()
    @IsNotEmpty({message: 'Este campo no puede estar vacio'})
    idVentaWeb: number;

    @ApiProperty({example: 2})
    @IsInt()
    @IsOptional()
    idUsuario: number;

    @ApiProperty({example: 'PENDIENTE'})
    @IsEnum(EstadoDeEnvio)
    estado: EstadoDeEnvio;

    @ApiProperty({example: '2026-12-09T19:25:00.000Z'})
    @IsDateString()
    @IsOptional()
    fechaYhora: string;

    @ApiProperty({example:'Pedido recibido en plataforma, pendiente de confirmación de pago'})
    @IsOptional()
    @IsString()
    comentarios?: string;
}