import { ApiProperty } from "@nestjs/swagger";
import { IsDateString, IsEnum, IsInt, IsNotEmpty, IsNumber, IsOptional, IsString, MaxLength, MinLength } from 'class-validator'
import { EstadoDeEnvio, OrigenVenta } from "../../../generated/prisma/enums.js";



export class CreateVentaWebDto{

    @ApiProperty({example: '2026-12-09T19:25:00.000Z'})
    @IsDateString()
    @IsOptional()
    fechaYhora?: string;

    @ApiProperty({example: 'WEB'})
    @IsEnum(OrigenVenta)
    origen: OrigenVenta;

    @ApiProperty({example: 1})
    @IsOptional()
    @IsInt({message:'El id de cliente debe ser un numero'})
    idClienteWeb?: number;

    @ApiProperty({example:1})
    @IsOptional()
    @IsInt({message:'El id de usuario debe ser un numero'})
    idUsuario?: number;

    @ApiProperty({example: '123'})
    @IsString()
    numero_ticket: string;

    @ApiProperty({example: 'PENDIENTE'})
    @IsEnum(EstadoDeEnvio)
    estado: EstadoDeEnvio;

    @ApiProperty({example: 'Maria Gonzales'})
    @IsString()
    @IsNotEmpty({message:'Este campo no puede estar vacio'})
    @MinLength(8,{message:'Este campo no puede tener menos de 8 caracteres'})
    @MaxLength(30,{message: 'Este campo no puede tener mas de 30 caracteres'})
    nombre_envio: string;

    @ApiProperty({example:'3005674561'})
    @IsString()
    @IsNotEmpty({message:'Este campo no puede estar vacio'})
    telefono_envio: string;

    @ApiProperty({example: 'Calle 85 # 15-40, Apto 302, Bogotá'})
    @IsNotEmpty({message: ' Este campo no puede estar vacio'})
    @IsString()
    direccion_envio: string;

    @ApiProperty({example: 'Edificio ladrillo rojo frente al parque, dejar en portería'})
    @IsOptional()
    @IsString()
    referencias_envio: string;
   
    @ApiProperty({example: 230.000})
    @IsInt()
    @IsNotEmpty({message: 'Este campo no puede estar vacio'})
    total: number;

}