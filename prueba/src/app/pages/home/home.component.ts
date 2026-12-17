import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { JuegoService } from '../../core/services/juego.service';
import { ElementoJuego } from '../../core/models/juego.model';
import { GameCardComponent } from '../../shared/components/game-card/game-card.component';
import { CountdownBadgeComponent } from '../../shared/components/countdown-badge/countdown-badge.component';

/**
 * Página principal (Home) inspirada en la ficha de Epic Games Store para "Lentos y Curiosos".
 */
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, GameCardComponent, CountdownBadgeComponent],
  template: `
    <section class="hero">
      <span class="pill">LOW-POLY ARCADE CHASE</span>
      <h1>Lentos y Curiosos</h1>
      <p>
        Conduce un <strong>Fiat 500 clásico low-poly</strong> perseguido por la policía.
        Tienes <strong>3 minutos (180 segundos)</strong> para esquivar bloqueos, doblar esquinas cerradas
        y lograr escapar antes de que se agote el reloj.
      </p>
      <div class="hero-actions">
        <a routerLink="/descarga" class="primary-link">Descargar Ahora</a>
        <a routerLink="/catalogo" class="secondary-link">Catálogo y Filtro</a>
        <app-countdown-badge
          [tiempoRestante]="180"
          [activa]="demoActiva"
          (alternarEstado)="demoActiva = $event"
        />
      </div>
    </section>

    <section class="section-block">
      <h2>Elementos destacados del juego</h2>
      @if (seleccionado) {
        <p class="selection-banner">
          Seleccionado: <strong>{{ seleccionado.titulo }}</strong> — {{ seleccionado.descripcion }}
        </p>
      }
      <div class="grid-cards">
        @for (item of destacados; track item.id) {
          <app-game-card
            [elemento]="item"
            textoBoton="Seleccionar"
            (elementoSeleccionado)="seleccionado = $event"
          />
        }
      </div>
    </section>
  `,
  styles: [`
    .hero {
      background: linear-gradient(135deg, #161824 0%, #1f2438 100%);
      border: 1px solid #2b3048; border-radius: 12px; padding: 2rem; color: #f8fafc;
    }
    .pill { font-size: 0.75rem; font-weight: 700; color: #38bdf8; letter-spacing: 0.08em; }
    h1 { margin: 0.5rem 0; font-size: 2rem; }
    p { max-width: 65ch; color: #cbd5e1; line-height: 1.5; }
    .hero-actions { display: flex; align-items: center; gap: 0.9rem; margin-top: 1.25rem; flex-wrap: wrap; }
    .primary-link {
      background: #0078f2; color: #fff; text-decoration: none; padding: 0.6rem 1.1rem;
      border-radius: 7px; font-weight: 600;
    }
    .secondary-link {
      background: #252736; color: #f8fafc; text-decoration: none; padding: 0.6rem 1.1rem;
      border-radius: 7px; border: 1px solid #393d52;
    }
    .section-block { margin-top: 2rem; }
    .selection-banner {
      background: #172536; border-left: 4px solid #38bdf8; padding: 0.75rem 1rem;
      border-radius: 6px; color: #e2e8f0;
    }
    .grid-cards {
      display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 1rem; margin-top: 1rem;
    }
  `],
})
export class HomeComponent {
  private readonly juegoService = inject(JuegoService);
  readonly destacados: ElementoJuego[] = this.juegoService
    .getElementos()
    .filter((el) => el.destacado);

  demoActiva = false;
  seleccionado: ElementoJuego | null = null;
}
