import { Injectable } from '@nestjs/common';
import { AtencionApiDto } from '../dto/atencion-api.dto';
import { AtencionBffDto } from '../dto/atencion-bff.dto';

@Injectable()
export class AtencionMapper {
  toBff(atencion: AtencionApiDto): AtencionBffDto {
    return {
      id: atencion.id,
      paciente: this.formatearNombre(
        atencion.pacienteNombre,
        atencion.pacienteApellido,
      ),
      medico: this.formatearNombre(
        atencion.medicoNombre,
        atencion.medicoApellido,
      ),
      especialidad: atencion.especialidad.toLowerCase(),
      fechaHora: atencion.fechaHora,
      prevision: atencion.prevision,
      copago: this.calcularCopago(
        atencion.prevision,
        atencion.valorConsulta,
      ),
      estado: atencion.estado,
    };
  }

  private formatearNombre(nombre: string, apellido: string): string {
    return `${nombre.charAt(0).toUpperCase()}. ${apellido}`;
  }

  private calcularCopago(prevision: string, valorConsulta: number): number {
    switch (prevision.toUpperCase()) {
      case 'FONASA':
        return valorConsulta * 0.2;
      case 'ISAPRE':
        return valorConsulta * 0.3;
      case 'PARTICULAR':
        return valorConsulta;
      default:
        throw new Error('Previsión no reconocida');
    }
  }
}