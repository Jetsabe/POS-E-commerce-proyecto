import { ApiProperty } from "@nestjs/swagger";
import { IsInt, IsNotEmpty, IsOptional,IsDateString, IsString, IsEnum, } from 'class-validator'
import { Resolucion } from "../../../generated/prisma/enums.js";

export class CreateGarantiaDto{
    @ApiProperty({example:1})
    @IsInt({message:'Se espera un numero entero'})
    @IsNotEmpty({message:'Este campo no puede estar vacio'})
    idDetalleVenta: number;

    @ApiProperty({example: 2})
    @IsInt({message:'Se espera un numero entero'})
    @IsOptional()
    idUsuario?: number;

    @ApiProperty({example: '2026-12-08'})
    @IsDateString()
    @IsNotEmpty({message:'Este campo no puede estar vacio'})
    fecha_reclamo: string;
    
    @ApiProperty({example:'2026-01-10'})
    @IsDateString()
    @IsOptional()
    fecha_resolucion?: string;

    @ApiProperty({example:'Fallo en la costura'})
    @IsString()
    @IsNotEmpty({message:'Este campo no puede estar vacio'})
    motivo: string;

    @ApiProperty({example:'Costura descosida en la manga izquierda con 2 días de uso; se aprueba cambio por prenda nueva'})
    @IsString()
    @IsOptional()
    observacion?: string;

    @ApiProperty({example:'APROBADO'})
    @IsEnum(Resolucion)
    resolucion: Resolucion
}