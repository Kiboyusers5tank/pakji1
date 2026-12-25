import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { DestinasiModule } from './destinasi/destinasi.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    PrismaModule,
    DestinasiModule,
    AuthModule,
  ],
})
export class AppModule {}
