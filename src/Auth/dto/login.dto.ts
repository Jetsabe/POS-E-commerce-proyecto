import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class LoginDto {
  @ApiProperty({ example: 'admin@tienda.com' })
  @IsEmail({}, { message: 'El correo no tiene formato válido' })
  @IsNotEmpty({ message: 'Este campo es obligatorio' })
  correo: string;

  @ApiProperty({ example: '123456' })
  @IsString({ message: 'Se esperaba texto' })
  @IsNotEmpty({ message: 'Este campo es obligatorio' })
  password: string;
}
