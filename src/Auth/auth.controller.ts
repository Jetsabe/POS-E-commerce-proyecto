import { Body, Controller, Post } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthService } from './auth.service.js';
import { LoginDto } from './dto/login.dto.js';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @ApiOperation({ summary: 'Iniciar sesión como empleado (ADMIN, CAJERO, VENDEDOR)' })
  @Post('login')
  loginUsuario(@Body() loginDto: LoginDto) {
    return this.authService.loginUsuario(loginDto);
  }

  @ApiOperation({ summary: 'Iniciar sesión como Cliente Web' })
  @Post('login-cliente')
  loginCliente(@Body() loginDto: LoginDto) {
    return this.authService.loginCliente(loginDto);
  }
}
