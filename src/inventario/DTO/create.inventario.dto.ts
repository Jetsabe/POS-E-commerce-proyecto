import { ApiProperty } from "@nestjs/swagger";
import { IsEnum, IsInt, IsNotEmpty, IsOptional, IsString, MaxLength, MinLength } from 'class-validator'
import { ColorDisponible, Talla } from "../../../generated/prisma/enums.js";

export class CreateInventarioDto{
    @ApiProperty({ example: '1'})
    @IsInt({message:'El id catalogo debe ser un numero'})
    @IsNotEmpty({message:'Este campo es obligatorio'})
    idCatalogo: number;

    @ApiProperty({example: 'SUD-NEG-M-001'})
    @IsNotEmpty({message:'El codigo SKU es obligatorio'})
    @MinLength(4,{message:'Debe tener al menos 4 caracteres'})
    @MaxLength(30,{message:'No debe contener mas de 30 caracteres'})
    @IsString({message:'Se espera una cadena de texto'})
    sku: string;

    @ApiProperty({enum: Talla, example: 'M'})
    @IsEnum(Talla)
    @IsOptional()
    @IsNotEmpty({message:'Este campo es obligatorio'})
    talla: Talla;

    @ApiProperty({enum: ColorDisponible, example: 'MARRON'})
    @IsEnum(ColorDisponible)
    @IsOptional()
    @IsNotEmpty({message: 'Este campo es obligatorio'})
    color: ColorDisponible;

    @ApiProperty({example: '350'})
    @IsInt({message: 'Se espera un numero entero'})
    @IsNotEmpty({message: 'Este campo no puede estar vacio'})
    cant_disponible: number;

    @ApiProperty({example: 'Ropa Deportiva Genesis'})
    @IsNotEmpty({message: 'Este campo es obligatorio'})
    @IsString({message: 'Se espera una cadena de texto'})
    proveedor: string;

    @ApiProperty({example: '550.000'})
    @IsNotEmpty({message:'Este campo no puede estar vacio'})
    @IsInt({message: 'Se espera un numero entero'})
    precio_costo: number

}