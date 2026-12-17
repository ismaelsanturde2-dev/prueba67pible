import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { ElementoJuego, RegistroJugador } from '../models/juego.model';

/**
 * Servicio central con los datos de "Lentos y Curiosos" y el estado de jugadores registrados.
 */
@Injectable({
  providedIn: 'root',
})
export class JuegoService {
  private readonly elementosIniciales: ElementoJuego[] = [
    {
      id: 1,
      titulo: 'Fiat 500 Clásico (1968) — "El Peque"',
      categoria: 'Vehiculos',
      velocidadMaxKmh: 98,
      tiempoLimiteSegundos: 180,
      destacado: true,
      descripcion:
        'Compacto, ligero y con estética low-poly: ideal para colarse por callejones estrechos antes de que te bloqueen.',
      etiquetaEstado: 'Listo para escapar',
    },
    {
      id: 2,
      titulo: 'Patrulla Urbana Low-Poly',
      categoria: 'Vehiculos',
      velocidadMaxKmh: 132,
      tiempoLimiteSegundos: 180,
      destacado: true,
      descripcion:
        'Más veloz en recta que el Fiat 500, pero sufre en curvas cerradas y frenadas de última hora.',
      etiquetaEstado: 'En persecución',
    },
    {
      id: 3,
      titulo: 'Casco Antiguo y Plaza Mayor (3:00)',
      categoria: 'Zonas',
      velocidadMaxKmh: 98,
      tiempoLimiteSegundos: 180,
      destacado: true,
      descripcion:
        'Mapa urbano con rotondas, soportales y atajos donde tienes 180 segundos para despistar a la policía.',
      etiquetaEstado: 'Cuenta atrás activa',
    },
    {
      id: 4,
      titulo: 'Edición Estándar "Lentos y Curiosos"',
      categoria: 'Ediciones',
      velocidadMaxKmh: 98,
      tiempoLimiteSegundos: 180,
      destacado: false,
      descripcion:
        'Juego base con modo huida de 3 minutos, físicas arcade low-poly y marcador de tiempo.',
      etiquetaEstado: 'Gratis / Demo',
    },
    {
      id: 5,
      titulo: 'Edición Coleccionista Low-Poly',
      categoria: 'Ediciones',
      velocidadMaxKmh: 102,
      tiempoLimiteSegundos: 180,
      destacado: false,
      descripcion:
        'Incluye carrocerías clásicas adicionales para el Fiat 500 y circuito nocturno.',
      etiquetaEstado: 'Edición especial',
    },
  ];

  private readonly registrosSubject = new BehaviorSubject<RegistroJugador[]>([]);
  public readonly registros$: Observable<RegistroJugador[]> = this.registrosSubject.asObservable();

  /** Devuelve una copia del catálogo completo del juego. */
  getElementos(): ElementoJuego[] {
    return [...this.elementosIniciales];
  }

  /** Registra un nuevo jugador y emite la lista actualizada. */
  registrarJugador(datos: RegistroJugador): void {
    const actuales = this.registrosSubject.value;
    this.registrosSubject.next([...actuales, datos]);
  }
}
