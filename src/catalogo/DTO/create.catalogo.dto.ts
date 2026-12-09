import { ApiProperty } from '@nestjs/swagger'
import { IsString,IsNotEmpty, IsEnum, IsOptional, IsInt, MinLength, MaxLength} from 'class-validator';
import { Categoria } from '../../../generated/prisma/enums.js';

export class CreateCatalogoDto {
    @ApiProperty({example: 'conjunto deportivo'})
    @IsString()
    @MinLength(2,{message:'el nombre no puede tener menos de 2 caracteres'})
    @MaxLength(20,{message:'el nombre solo puede tener maximo 20 caracteres'})
    @IsNotEmpty({message: 'este campo es obligatorio'})
    nombre: string

    @ApiProperty({enum: Categoria, example: 'SUDADERA'})
    @IsEnum(Categoria)
    @IsOptional()
    categoria: Categoria

    @ApiProperty({example: 'licrado'})
    @IsString({message:'se espera una cadena de texto'})
    @IsOptional()
    @IsNotEmpty({message:'este campo es obligatorio'})
    material: string

    @ApiProperty({example:'15.000'})
    @IsInt()
    @IsNotEmpty({message:'este campo es obligatorio'})
    precio: number 
}