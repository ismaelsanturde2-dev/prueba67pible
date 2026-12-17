import { Component, EventEmitter, Input, Output } from '@angular/core';

/**
 * Componente presentacional inferior (bottom/footer) con datos del proyecto y botón para subir.
 */
@Component({
  selector: 'app-footer-bottom',
  standalone: true,
  template: `
    <footer class="epic-footer">
      <div>
        <strong>{{ tituloProyecto }}</strong>
        <p>{{ notaPie }}</p>
      </div>
      <button type="button" class="btn-top" (click)="onVolverArriba()">
        {{ textoBotonArriba }}
      </button>
    </footer>
  `,
  styles: [`
    .epic-footer {
      display: flex; justify-content: space-between; align-items: center; gap: 1rem;
      padding: 1.25rem 1.5rem; background: #121216; color: #a1a1aa;
      border-top: 1px solid #26262f; margin-top: 2rem; flex-wrap: wrap;
    }
    strong { color: #f4f4f6; }
    p { margin: 0.25rem 0 0; font-size: 0.85rem; }
    .btn-top {
      background: #1e1e26; color: #f4f4f6; border: 1px solid #32323e;
      padding: 0.45rem 0.9rem; border-radius: 6px; cursor: pointer;
    }
    .btn-top:hover { background: #2a2a36; }
  `],
})
export class FooterBottomComponent {
  @Input() tituloProyecto = 'Lentos y Curiosos — Proyecto 2º DAM (RA1)';
  @Input() notaPie = 'Fiat 500 low-poly · Persecución policial de 3 minutos · Interfaz estilo tienda.';
  @Input() textoBotonArriba = 'Subir arriba';

  @Output() volverArriba = new EventEmitter<void>();

  /** Emite el evento para volver al inicio de la página. */
  onVolverArriba(): void {
    this.volverArriba.emit();
  }
}
