import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

export interface EnlaceNav {
  label: string;
  ruta: string;
}

/**
 * Componente presentacional de cabecera (header) inspirado en Epic Games Store.
 */
@Component({
  selector: 'app-navbar-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="epic-header">
      <div class="brand-area">
        <span class="brand-badge">{{ marca }}</span>
        <span class="brand-sub">{{ subtitulo }}</span>
      </div>

      <nav class="nav-links" aria-label="Navegación principal">
        @for (enlace of enlaces; track enlace.ruta) {
          <a
            [routerLink]="enlace.ruta"
            routerLinkActive="active"
            [routerLinkActiveOptions]="{ exact: enlace.ruta === '/' }"
            (click)="onSeleccionarRuta(enlace.ruta)"
          >
            {{ enlace.label }}
          </a>
        }
      </nav>

      <button type="button" class="btn-cta" (click)="onAccionPrincipal()">
        {{ textoBoton }}
      </button>
    </header>
  `,
  styles: [`
    .epic-header {
      display: flex; align-items: center; justify-content: space-between; gap: 1rem;
      padding: 0.9rem 1.5rem; background: #121216; color: #f4f4f6;
      border-bottom: 1px solid #26262f; flex-wrap: wrap;
    }
    .brand-area { display: flex; align-items: baseline; gap: 0.6rem; }
    .brand-badge { font-weight: 800; letter-spacing: 0.06em; color: #0078f2; }
    .brand-sub { font-size: 0.85rem; color: #a1a1aa; }
    .nav-links { display: flex; gap: 0.75rem; flex-wrap: wrap; }
    .nav-links a {
      color: #d4d4d8; text-decoration: none; font-size: 0.92rem; padding: 0.35rem 0.65rem;
      border-radius: 6px;
    }
    .nav-links a.active, .nav-links a:hover { background: #22222c; color: #ffffff; }
    .btn-cta {
      background: #0078f2; color: #fff; border: none; padding: 0.5rem 1rem;
      border-radius: 6px; font-weight: 600; cursor: pointer;
    }
    .btn-cta:hover { background: #0062c4; }
  `],
})
export class NavbarHeaderComponent {
  @Input() marca = 'LENTOS & CURIOSOS';
  @Input() subtitulo = 'Low-Poly Store';
  @Input() textoBoton = 'Descargar';
  @Input() enlaces: EnlaceNav[] = [
    { label: 'Inicio', ruta: '/' },
    { label: 'Catálogo y Filtro', ruta: '/catalogo' },
    { label: 'Descargas', ruta: '/descarga' },
    { label: 'Registro', ruta: '/registro' },
    { label: 'About Me', ruta: '/about-me' },
  ];

  @Output() rutaSeleccionada = new EventEmitter<string>();
  @Output() accionPrincipalClick = new EventEmitter<void>();

  /** Emite la ruta elegida al hacer clic en un enlace. */
  onSeleccionarRuta(ruta: string): void {
    this.rutaSeleccionada.emit(ruta);
  }

  /** Emite la acción principal del botón de descarga. */
  onAccionPrincipal(): void {
    this.accionPrincipalClick.emit();
  }
}
