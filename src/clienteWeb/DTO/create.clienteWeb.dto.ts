import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator'



export class CreateClienteWebDto{
    @ApiProperty({example:'Maria'})
    @IsString({message:'Se esperaba un texto'})
    @IsNotEmpty({message:'Este campo no puede estar vacio'})
    @MinLength(2,{message:'Este campo no puede tener menos de 2 caracteres'})
    @MaxLength(20,{message:'Este campo no debe tener mas de 30 caracteres'})
    nombre: string;

    @ApiProperty({example: 'maria@gmail.com'})
    @IsNotEmpty({message:'Este campo no debe ir vacio'})
   @IsEmail({}, { message: 'El correo no tiene un formato válido' })
   correo: string;

   @ApiProperty({ example: '3005674561' })
   @IsString({ message: 'El teléfono debe ser texto' })
   @IsNotEmpty({ message: 'Este campo no debe estar vacío' })
   telefono: string;

   @ApiProperty({example: '123abc'})
   @IsNotEmpty({message:'Este campo no puede estar vacio'})
   @IsString()
   password: string


}