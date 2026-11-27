import { Controller, Get, Param } from '@nestjs/common';
import { AtencionesService } from './atenciones.service';
import { AtencionMapper } from './mappers/atencion.mapper';
import { AtencionBffDto } from './dto/atencion-bff.dto';

@Controller('api/atenciones')
export class AtencionesController {
  constructor(
    private readonly atencionesService: AtencionesService,
    private readonly atencionMapper: AtencionMapper,
  ) {}

  @Get()
  async obtenerAtenciones(): Promise<AtencionBffDto[]> {
    const atenciones = await this.atencionesService.obtenerAtenciones();

    return atenciones.map((atencion) =>
      this.atencionMapper.toBff(atencion),
    );
  }

  @Get(':id')
  async obtenerAtencionPorId(
    @Param('id') id: string,
  ): Promise<AtencionBffDto> {
    const atencion =
      await this.atencionesService.obtenerAtencionPorId(id);

    return this.atencionMapper.toBff(atencion);
  }
}