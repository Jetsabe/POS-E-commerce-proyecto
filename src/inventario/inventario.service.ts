import { ConflictException, Injectable, NotFoundException } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service.js'
import { CreateInventarioDto } from './DTO/create.inventario.dto.js'
import { UpdateInventarioDto } from './DTO/update.inventario.dto.js'



@Injectable()
export class InventarioService {
  constructor(private readonly prisma: PrismaService) {}

  
  async create(createInventarioDto: CreateInventarioDto) {
    const catalogoExiste = await this.prisma.catalogo.findUnique({
      where: { id: createInventarioDto.idCatalogo },
    });
    if (!catalogoExiste) {
      throw new NotFoundException(
        `El producto con ID ${createInventarioDto.idCatalogo} no existe en el catálogo`,
      );
    }

    
    const skuNormalizado = createInventarioDto.sku.trim().toUpperCase();
    const skuExiste = await this.prisma.inventario.findUnique({
      where: { sku: skuNormalizado },
    });
    if (skuExiste) {
      throw new ConflictException(`El SKU "${skuNormalizado}" ya está registrado`);
    }

    return this.prisma.inventario.create({
      data: {
        ...createInventarioDto,
        sku: skuNormalizado,
      },
      include: { catalogo: true },
    });
  }

  async findOne(id: number, role?: string){
    const item = await this.prisma.inventario.findUnique({
      where: {id},
      include: {catalogo: true},
    });
    if (!item){
      throw new NotFoundException(`El registro de inventario con ID ${id} no existe`);
    }
    return item
  }

  async findAll(role?: string) {
    const items = await this.prisma.inventario.findMany({
      orderBy: { id: 'asc' },
      include: { catalogo: true },
    });

    // Agregamos los campos calculados al vuelo sin tocar la base de datos- para saber la inversion que hay en stock
    return items.map((item) => ({
      ...item,
      inversion_total: item.precio_costo * item.cant_disponible, // Ej: 75.000 * 20 = 1.500.000
      ganancia_potencial: (item.catalogo.precio - item.precio_costo) * item.cant_disponible, // Ej: 65.000 * 20 = 1.300.000
    }));
  }
 async update(id: number, data: UpdateInventarioDto) {
    await this.findOne(id);
    if (data.idCatalogo) {
    const catalogo = await this.prisma.catalogo.findUnique({
      where: { id: data.idCatalogo },
    });
    if (!catalogo) {
      throw new NotFoundException(`El catálogo con id ${data.idCatalogo} no existe`);
    }
  }
    return this.prisma.inventario.update({
      where: { id },
      data,
    });
  }

  async remove(id: number){
    await this.findOne(id); 
    return this.prisma.inventario.delete({
      where: {id},
    });
  }
 }
  
