import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString, MaxLength, MinLength } from 'class-validator'
import { Role } from "../../../generated/prisma/enums.js";

export class CreateUsuarioDto {
    @ApiProperty({example: 'Maria'})
    @IsString({message: 'Se esperaba texto'})
    @IsNotEmpty({message: 'Este campo es obligatorio'})
    @MinLength(2,{message: 'Este campo no puede tener menos de 2 caracteres'})
    @MaxLength(20,{message:' Este campo no puede tener mas de 30 caracteres'})
    nombre: string;

    @ApiProperty({example: 'maria@gmail.com'})
    @IsEmail({}, {message: 'El correo no tiene formato valido'})
    correo: string;

    @ApiProperty({example: '123abc'})
    @IsString()
    @IsNotEmpty({message: 'Este campo es obligatorio'})
    password: string

    @ApiProperty({enum: Role, example: 'ADMIN'})
    @IsEnum(Role)
    @IsOptional()
    role?: Role 
}