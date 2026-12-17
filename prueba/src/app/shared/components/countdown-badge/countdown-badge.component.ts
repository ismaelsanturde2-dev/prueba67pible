import { Component, EventEmitter, Input, Output } from '@angular/core';

/**
 * Componente presentacional que muestra el tiempo de escape de 3 minutos (180s).
 */
@Component({
  selector: 'app-countdown-badge',
  standalone: true,
  template: `
    <div class="timer-box">
      <span class="label">{{ etiqueta }}</span>
      <strong class="time">{{ tiempoRestante }}s</strong>
      <button type="button" (click)="onAlternar()">
        {{ activa ? 'Pausar demo' : 'Probar pulso' }}
      </button>
    </div>
  `,
  styles: [`
    .timer-box {
      display: inline-flex; align-items: center; gap: 0.75rem;
      background: #1b1b24; border: 1px solid #2e2e3d; padding: 0.55rem 0.9rem;
      border-radius: 8px; color: #f4f4f6;
    }
    .label { font-size: 0.85rem; color: #a1a1aa; }
    .time { font-size: 1.05rem; color: #38bdf8; }
    button {
      background: #0078f2; color: #fff; border: none; border-radius: 5px;
      padding: 0.35rem 0.65rem; cursor: pointer; font-size: 0.8rem;
    }
  `],
})
export class CountdownBadgeComponent {
  @Input() etiqueta = 'Ventana de escape';
  @Input() tiempoRestante = 180;
  @Input() activa = false;

  @Output() alternarEstado = new EventEmitter<boolean>();

  /** Emite el estado opuesto al pulsar el botón. */
  onAlternar(): void {
    this.alternarEstado.emit(!this.activa);
  }
}
