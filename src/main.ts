import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule, ObserveInstrument } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  const config = new DocumentBuilder()
    .setTitle('API E-commerce & POS')
    .setDescription('Documentación de la API de Tienda Física y Web')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);

  SwaggerModule.setup('api', app, document, {
    swaggerOptions: {
      persistAuthorization: true, // 👈 Mantiene la sesión activa si recargas F5
    },
    customJsStr: `
      setInterval(() => {
        const topbar = document.querySelector('.topbar-wrapper');
        if (!topbar) return;

        let badge = document.getElementById('user-jwt-badge');
        if (!badge) {
          badge = document.createElement('div');
          badge.id = 'user-jwt-badge';
          badge.style.cssText = 'margin-left:auto;margin-right:20px;padding:6px 14px;border-radius:20px;font-family:sans-serif;font-size:13px;font-weight:bold;color:#fff;background:#1e293b;border:1px solid #38bdf8;';
          topbar.appendChild(badge);
        }

        try {
          const authData = JSON.parse(localStorage.getItem('authorized') || '{}');
          const token = authData?.bearer?.value;
          if (token) {
            const payload = JSON.parse(atob(token.split('.')[1]));
            badge.innerHTML = '👤 ' + payload.correo + ' &nbsp;|&nbsp; 🛡️ ' + payload.role;
            badge.style.display = 'block';
          } else {
            badge.innerHTML = '🔓 Sin sesión iniciada';
          }
        } catch (e) {
          badge.innerHTML = '🔓 Sin sesión iniciada';
        }
      }, 1000);
    `,
  });

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
