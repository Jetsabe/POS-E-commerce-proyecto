import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateClienteWebDto } from './DTO/create.clienteWeb.dto.js';
import { UpdateClienteWebDto } from './DTO/update.clienteWeb.dto.js';
import bcrypt from 'bcryptjs';



@Injectable()
export class ClienteWebService {
    constructor(private readonly prisma: PrismaService ){}


    async create(createClienteWeb: CreateClienteWebDto){
        const correo = createClienteWeb.correo.toLowerCase().trim();
        const usuarioExistente = await this.prisma.clienteWeb.findUnique({
            where: {correo:correo},
        });
        if (usuarioExistente){
            throw new ConflictException(
                 `El correo ${correo} ya está registrado`,
            );
            
        }
            const hashedPassword = await bcrypt.hash(createClienteWeb.password, 10);

    return this.prisma.clienteWeb.create({
      data: {
        nombre: createClienteWeb.nombre,
        correo,
        telefono: createClienteWeb.telefono,
        password: hashedPassword,
      },
      select: {
        id: true,
        nombre: true,
        correo: true,
        telefono: true,
      },
    });
    }
    async findOne(id: number) {
        const clienteWeb = await this.prisma.clienteWeb.findUnique({
            where: {id},
            select: {
                id: true,
                nombre: true,
                correo: true,
                telefono: true
            }
            
        });
     if (!clienteWeb) {
            throw new NotFoundException(`El cliente con ID ${id} no existe`);
        }

        return clienteWeb;
    }
    async findAll(){
    return this.prisma.clienteWeb.findMany({
        where:{ activo: true},
        orderBy: { id: 'asc'},
    select: {
        id: true,
        nombre: true,
         correo: true,
                telefono: true
    },
    });
     }
    async update(id: number, data: UpdateClienteWebDto){
        await this.findOne(id);

        if (data.correo) {
            data.correo = data.correo.toLowerCase().trim();
        }
        if (data.password){
            data.password = await bcrypt.hash(data.password, 10);
        }
        return this.prisma.clienteWeb.update({
            where: { id },
            data,
            select: {
                correo: true,
                nombre: true,
                telefono: true,
            }
        })
    } 
    async remove(id: number) {
  await this.findOne(id);
  return this.prisma.clienteWeb.update({
    where: { id },
    data: { activo: false },
    select: { id: true, nombre: true, activo: true },
  });
}

  }
