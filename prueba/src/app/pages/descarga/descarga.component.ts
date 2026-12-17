import { Component, inject } from '@angular/core';
import { JuegoService } from '../../core/services/juego.service';
import { ElementoJuego } from '../../core/models/juego.model';
import { GameCardComponent } from '../../shared/components/game-card/game-card.component';

/**
 * Página de descargas estilo Epic Games Store para obtener ediciones y paquetes del juego.
 */
@Component({
  selector: 'app-descarga',
  standalone: true,
  imports: [GameCardComponent],
  template: `
    <section>
      <h2>Centro de Descargas — Lentos y Curiosos</h2>
      <p class="sub">Elige tu edición o paquete de contenido para preparar la descarga.</p>

      @if (estadoDescarga) {
        <div class="download-alert">{{ estadoDescarga }}</div>
      }

      <div class="grid-cards">
        @for (ed of ediciones; track ed.id) {
          <app-game-card
            [elemento]="ed"
            textoBoton="Preparar descarga"
            (elementoSeleccionado)="iniciarDescarga($event)"
          />
        }
      </div>
    </section>
  `,
  styles: [`
    h2 { margin: 0 0 0.25rem; color: #f8fafc; }
    .sub { color: #94a3b8; margin-bottom: 1.25rem; }
    .download-alert {
      background: #14332a; border: 1px solid #22c55e; color: #dcfce7;
      padding: 0.85rem 1rem; border-radius: 8px; margin-bottom: 1.25rem;
    }
    .grid-cards {
      display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1rem;
    }
  `],
})
export class DescargaComponent {
  private readonly juegoService = inject(JuegoService);
  readonly ediciones: ElementoJuego[] = this.juegoService
    .getElementos()
    .filter((el) => el.categoria === 'Ediciones' || el.categoria === 'Vehiculos');

  estadoDescarga = '';

  /** Simula el inicio de descarga de la edición o paquete elegido. */
  iniciarDescarga(elemento: ElementoJuego): void {
    this.estadoDescarga = `Instalador de "${elemento.titulo}" preparado (objetivo: escapar en ${elemento.tiempoLimiteSegundos}s).`;
  }
}
