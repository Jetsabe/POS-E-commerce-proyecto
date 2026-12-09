import { ConflictException, Injectable, NotFoundException } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service.js'
import { CreateUsuarioDto } from './DTO/create.usuario.dto.js'
import { UpdateUsuarioDto } from './DTO/update.usuario.dto.js'
import bcrypt from 'bcryptjs';




@Injectable()
export class UsuarioService {
    constructor(private readonly prisma: PrismaService) {}

    async create(createUsuarioDto: CreateUsuarioDto) {
    const correo = createUsuarioDto.correo.toLowerCase().trim();

    const usuarioExistente = await this.prisma.usuario.findUnique({
      where: { correo: correo },
    });

    if (usuarioExistente) {
      throw new ConflictException(
        `El correo ${correo} ya está registrado`,
      );
    }

    const hashedPassword = await bcrypt.hash(createUsuarioDto.password, 10);

    return this.prisma.usuario.create({
      data: {
        ...createUsuarioDto,
        correo: correo,
        password: hashedPassword,
      },
      select: {
        id: true,
        nombre: true,
        correo: true,
        role: true,
      },
    });
  }

    async findOne(id: number) {
    const usuario = await this.prisma.usuario.findUnique({
      where: { id },
      select: {
        id: true,
        nombre: true,
        correo: true,
        role: true,
      },
    });

    if (!usuario) {
      throw new NotFoundException(`El usuario con ID ${id} no existe`);
    }

    return usuario;
  }

  async findAll(){
    return this.prisma.usuario.findMany({
        orderBy: {id: 'asc'},
        select: {
            id: true,
            nombre: true,
            role: true
        },
    });
  }
  
  async update(id: number, data: UpdateUsuarioDto){
    await this.findOne(id);
     if (data.password) {
      data.password = await bcrypt.hash(data.password, 10);
    }
    return this.prisma.usuario.update({
        where: {id},
        data: UpdateUsuarioDto,
        select:{
             id: true,
        nombre: true,
        correo: true,
        role: true,
        },
    });
  }
async remove(id: number){
    await this.findOne(id);
    return this.prisma.usuario.delete({
        where: {id},
    });
}
 }