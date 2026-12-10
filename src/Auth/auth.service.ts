import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import bcrypt from 'bcryptjs';
import { PrismaService } from '../prisma/prisma.service.js';
import { LoginDto } from './dto/login.dto.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  async loginUsuario(loginDto: LoginDto) {
    const correoNormalizado = loginDto.correo.toLowerCase().trim();

    const usuario = await this.prisma.usuario.findUnique({
      where: { correo: correoNormalizado },
    });

    if (!usuario) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const passwordValido = await bcrypt.compare(
      loginDto.password,
      usuario.password,
    );

    if (!passwordValido) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const payload = {
      sub: usuario.id,
      correo: usuario.correo,
      role: usuario.role,
    };

    return {
      access_token: await this.jwtService.signAsync(payload),
      usuario: {
        id: usuario.id,
        nombre: usuario.nombre,
        correo: usuario.correo,
        role: usuario.role,
      },
    };
  }

  async loginCliente(loginDto: LoginDto) {
    const correoNormalizado = loginDto.correo.toLowerCase().trim();

    const cliente = await this.prisma.clienteWeb.findUnique({
      where: { correo: correoNormalizado },
    });

    if (!cliente) {
      throw new UnauthorizedException('Credenciales inválidas');
    }
    if (!cliente.activo) { throw new UnauthorizedException('Esta cuenta ha sido desactivada');
      
    }

    const passwordValido = await bcrypt.compare(
      loginDto.password,
      cliente.password,
    );

    if (!passwordValido) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const payload = {
      sub: cliente.id,
      correo: cliente.correo,
      role: 'CLIENTE', 
    };

    return {
      access_token: await this.jwtService.signAsync(payload),
      cliente: {
        id: cliente.id,
        nombre: cliente.nombre,
        correo: cliente.correo,
        telefono: cliente.telefono,
      },
    };
  }
}
