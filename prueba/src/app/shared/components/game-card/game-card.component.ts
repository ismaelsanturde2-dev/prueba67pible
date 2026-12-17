import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ElementoJuego } from '../../../core/models/juego.model';

/**
 * Tarjeta presentacional reutilizable para vehículos, zonas y ediciones del juego.
 */
@Component({
  selector: 'app-game-card',
  standalone: true,
  template: `
    <article class="game-card" [class.destacada]="elemento.destacado">
      <div class="card-top">
        <span class="cat-tag">{{ elemento.categoria }}</span>
        <span class="status-tag">{{ elemento.etiquetaEstado }}</span>
      </div>

      <h3>{{ elemento.titulo }}</h3>
      <p class="desc">{{ elemento.descripcion }}</p>

      <div class="specs">
        <span>Vel. máx.: <strong>{{ elemento.velocidadMaxKmh }} km/h</strong></span>
        <span>Huida: <strong>{{ formatearSegundos(elemento.tiempoLimiteSegundos) }}</strong></span>
      </div>

      <button type="button" class="btn-select" (click)="onSeleccionar()">
        {{ textoBoton }}
      </button>
    </article>
  `,
  styles: [`
    .game-card {
      background: #181820; border: 1px solid #2a2a36; border-radius: 10px;
      padding: 1.1rem; color: #f4f4f6; display: flex; flex-direction: column; gap: 0.65rem;
    }
    .game-card.destacada { border-color: #0078f2; }
    .card-top { display: flex; justify-content: space-between; font-size: 0.78rem; }
    .cat-tag { color: #60a5fa; font-weight: 600; }
    .status-tag { color: #a1a1aa; }
    h3 { margin: 0; font-size: 1.05rem; }
    .desc { margin: 0; font-size: 0.9rem; color: #cbd5e1; flex: 1; }
    .specs { display: flex; justify-content: space-between; font-size: 0.82rem; color: #94a3b8; }
    .btn-select {
      background: #252532; color: #fff; border: 1px solid #3a3a4d;
      padding: 0.5rem 0.75rem; border-radius: 6px; cursor: pointer; font-weight: 600;
    }
    .btn-select:hover { background: #0078f2; border-color: #0078f2; }
  `],
})
export class GameCardComponent {
  @Input() elemento: ElementoJuego = {
    id: 0,
    titulo: 'Fiat 500 Low-Poly',
    categoria: 'Vehiculos',
    velocidadMaxKmh: 98,
    tiempoLimiteSegundos: 180,
    destacado: false,
    descripcion: 'Vehículo clásico listo para escapar.',
    etiquetaEstado: 'Disponible',
  };
  @Input() textoBoton = 'Ver detalle';

  @Output() elementoSeleccionado = new EventEmitter<ElementoJuego>();

  /** Formatea segundos a mm:ss (por ejemplo 180 -> 3:00). */
  formatearSegundos(segundos: number): string {
    const mins = Math.floor(segundos / 60);
    const secs = segundos % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }

  /** Emite el elemento seleccionado hacia el componente padre. */
  onSeleccionar(): void {
    this.elementoSeleccionado.emit(this.elemento);
  }
}
