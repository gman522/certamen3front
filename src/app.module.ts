import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AtencionesModule } from './atenciones/atenciones.module';

@Module({
  imports: [AtencionesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
