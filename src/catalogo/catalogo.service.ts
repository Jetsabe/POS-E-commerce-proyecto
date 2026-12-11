import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateCatalogoDto } from './DTO/create.catalogo.dto.js';
import { updateCatalogoDto } from './DTO/update.catalogo.dto.js';

@Injectable()
export class CatalogoService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createCatalogoDto: CreateCatalogoDto) {
    const existe = await this.findByName(createCatalogoDto.nombre);
    if (existe) {
      throw new ConflictException(`El producto "${createCatalogoDto.nombre}" ya existe`);
    }
    return this.prisma.catalogo.create({
      data: createCatalogoDto,
    });
  }

  async findByName(nombre: string) {
    return this.prisma.catalogo.findFirst({
      where: {
        nombre: {
          equals: nombre.trim(),
          mode: 'insensitive',
        },
      },
    });
  }

  async findOne(id: number) {
    const producto = await this.prisma.catalogo.findUnique({
      where: { id },
      include: {
        inventarios: {
          select: {
            id: true,
            sku: true,
            talla: true,
            color: true,
            cant_disponible: true,
          },
        },
      },
    });

    if (!producto) {
      throw new NotFoundException(`El producto con ID ${id} no existe`);
    }

    return producto;
  }

  async findAll() {
    return this.prisma.catalogo.findMany({
      orderBy: { id: 'asc' },
      include: {
        inventarios: {
          select: {
            id: true,
            sku: true,
            talla: true,
            color: true,
            cant_disponible: true,
          },
        },
      },
    });
  }

  async update(id: number, data: updateCatalogoDto) {
    await this.findOne(id);
    return this.prisma.catalogo.update({
      where: { id },
      data,
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.catalogo.delete({
      where: { id },
    });
  }
}
