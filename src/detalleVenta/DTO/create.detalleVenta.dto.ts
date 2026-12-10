import { ApiProperty } from "@nestjs/swagger";
import { IsInt, IsNotEmpty, IsOptional } from 'class-validator'


export class CreateDetalleVentaDto{

    @ApiProperty({example: 1 })
    @IsInt({message:'Este es un numero entero'})
    @IsOptional()
    idPuntoVenta?: number;

    @ApiProperty({example: 2})
    @IsInt({message:'Este es un numero entero'})
    @IsOptional()
    idVentaWeb?: number;

    @ApiProperty({example: 3})
    @IsInt({message:'Este es un numero entero'})
    @IsNotEmpty({message: 'Este campo no puede estar vacio'})
    idInventario: number;

    @ApiProperty({example: 23})
    @IsInt({message:'Este es un numero entero'})
    @IsNotEmpty({message: 'Este campo no puede estar vacio'})
    cantidad: number;

    @ApiProperty({example: 23000})
    @IsInt({message:'Este es un numero entero'})
    @IsNotEmpty({message: 'Este campo no puede estar vacio'})
    precio_unitario: number;

    @ApiProperty({example:10000})
    @IsInt({message:'Este es un numero entero'})
    @IsNotEmpty({message: 'Este campo no puede estar vacio'})
    costo_unitario: number;


}