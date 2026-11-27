import {
  Injectable,
  NotFoundException,
  InternalServerErrorException,
} from '@nestjs/common';
import axios from 'axios';
import { AtencionApiDto } from './dto/atencion-api.dto';

@Injectable()
export class AtencionesService {
  private readonly baseUrl = 'http://localhost:3001/api/atenciones';

  async obtenerAtenciones(): Promise<AtencionApiDto[]> {
    try {
      const response = await axios.get<AtencionApiDto[]>(this.baseUrl, {
        timeout: 5000,
      });

      return response.data;
    } catch {
      throw new InternalServerErrorException(
        'Error al obtener las atenciones médicas',
      );
    }
  }

  async obtenerAtencionPorId(id: string): Promise<AtencionApiDto> {
    try {
      const response = await axios.get<AtencionApiDto>(
        `${this.baseUrl}/${encodeURIComponent(id)}`,
        { timeout: 5000 },
      );

      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 404) {
        throw new NotFoundException('Atención médica no encontrada');
      }

      throw new InternalServerErrorException(
        'Error al obtener la atención médica',
      );
    }
  }
}