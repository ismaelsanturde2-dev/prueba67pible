import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { JuegoService } from '../../core/services/juego.service';
import { CategoriaElemento, ElementoJuego } from '../../core/models/juego.model';
import { GameCardComponent } from '../../shared/components/game-card/game-card.component';

/**
 * Página con buscador por texto y filtro por categorías sobre el contenido del juego.
 */
@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [FormsModule, GameCardComponent],
  template: `
    <section>
      <h2>Buscador y Filtro — Lentos y Curiosos</h2>
      <p class="sub">Busca vehículos, zonas de huida de 3 minutos o ediciones disponibles.</p>

      <div class="filters-bar">
        <input
          type="search"
          [(ngModel)]="textoBusqueda"
          placeholder="Buscar (ej. Fiat 500, patrulla, plaza, edición)..."
          aria-label="Buscar en el catálogo"
        />

        <div class="category-buttons">
          @for (cat of categorias; track cat) {
            <button
              type="button"
              [class.active]="categoriaSeleccionada === cat"
              (click)="seleccionarCategoria(cat)"
            >
              {{ cat }}
            </button>
          }
        </div>
      </div>

      <p class="count">Resultados encontrados: <strong>{{ elementosFiltrados.length }}</strong></p>

      @if (elementosFiltrados.length === 0) {
        <p class="empty">No hay resultados para esa búsqueda.</p>
      } @else {
        <div class="grid-cards">
          @for (item of elementosFiltrados; track item.id) {
            <app-game-card
              [elemento]="item"
              textoBoton="Inspeccionar"
              (elementoSeleccionado)="elementoActivo = $event"
            />
          }
        </div>
      }

      @if (elementoActivo) {
        <aside class="detail-box">
          <h3>Ficha seleccionada: {{ elementoActivo.titulo }}</h3>
          <p>{{ elementoActivo.descripcion }}</p>
        </aside>
      }
    </section>
  `,
  styles: [`
    h2 { margin: 0 0 0.25rem; color: #f8fafc; }
    .sub, .count, .empty { color: #94a3b8; }
    .filters-bar { display: flex; flex-direction: column; gap: 0.85rem; margin: 1.25rem 0; }
    input[type='search'] {
      padding: 0.65rem 0.9rem; border-radius: 8px; border: 1px solid #334155;
      background: #0f172a; color: #f8fafc; font-size: 0.95rem; max-width: 520px;
    }
    .category-buttons { display: flex; gap: 0.5rem; flex-wrap: wrap; }
    .category-buttons button {
      background: #1e293b; color: #e2e8f0; border: 1px solid #334155;
      padding: 0.45rem 0.85rem; border-radius: 6px; cursor: pointer;
    }
    .category-buttons button.active {
      background: #0078f2; border-color: #0078f2; color: #fff; font-weight: 600;
    }
    .grid-cards {
      display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1rem;
    }
    .detail-box {
      margin-top: 1.5rem; background: #181820; border: 1px solid #0078f2;
      border-radius: 10px; padding: 1rem; color: #f8fafc;
    }
  `],
})
export class CatalogoComponent {
  private readonly juegoService = inject(JuegoService);
  private readonly todosElementos: ElementoJuego[] = this.juegoService.getElementos();

  readonly categorias: CategoriaElemento[] = ['Todos', 'Vehiculos', 'Zonas', 'Ediciones'];
  textoBusqueda = '';
  categoriaSeleccionada: CategoriaElemento = 'Todos';
  elementoActivo: ElementoJuego | null = null;

  /** Filtra los elementos por categoría activa y texto introducido. */
  get elementosFiltrados(): ElementoJuego[] {
    const consulta = this.textoBusqueda.trim().toLowerCase();
    return this.todosElementos.filter((item) => {
      const coincideCategoria =
        this.categoriaSeleccionada === 'Todos' || item.categoria === this.categoriaSeleccionada;
      const coincideTexto =
        !consulta ||
        item.titulo.toLowerCase().includes(consulta) ||
        item.descripcion.toLowerCase().includes(consulta);
      return coincideCategoria && coincideTexto;
    });
  }

  /** Actualiza la categoría seleccionada en el filtro. */
  seleccionarCategoria(categoria: CategoriaElemento): void {
    this.categoriaSeleccionada = categoria;
  }
}
