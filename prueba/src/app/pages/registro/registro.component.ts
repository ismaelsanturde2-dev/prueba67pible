import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { AsyncPipe } from '@angular/common';
import { JuegoService } from '../../core/services/juego.service';
import { RegistroJugador } from '../../core/models/juego.model';

/**
 * Página con cuestionario de registro para pilotos de "Lentos y Curiosos".
 */
@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [FormsModule, AsyncPipe],
  template: `
    <section class="registro-wrap">
      <h2>Registro de Piloto — Lentos y Curiosos</h2>
      <p class="sub">Regístrate para acceder a las pruebas del Fiat 500 y retos de 3 minutos.</p>

      <form #formRegistro="ngForm" (ngSubmit)="enviarFormulario(formRegistro)" class="form-card" novalidate>
        <label>
          Nickname *
          <input
            type="text"
            name="nickname"
            [(ngModel)]="modelo.nickname"
            required
            minlength="3"
            #nick="ngModel"
          />
        </label>
        @if (nick.invalid && nick.touched) {
          <small class="error">Introduce un nickname de al menos 3 caracteres.</small>
        }

        <label>
          Correo electrónico *
          <input
            type="email"
            name="email"
            [(ngModel)]="modelo.email"
            required
            email
            #correo="ngModel"
          />
        </label>
        @if (correo.invalid && correo.touched) {
          <small class="error">Introduce un correo electrónico válido.</small>
        }

        <label>
          Plataforma preferida
          <select name="plataforma" [(ngModel)]="modelo.plataforma">
            <option value="PC (Windows/Linux)">PC (Windows/Linux)</option>
            <option value="Navegador Web">Navegador Web</option>
            <option value="Consola">Consola</option>
          </select>
        </label>

        <label class="checkbox-row">
          <input type="checkbox" name="aceptaNoticias" [(ngModel)]="modelo.aceptaNoticias" />
          Quiero recibir actualizaciones de desarrollo low-poly
        </label>

        <button type="submit" [disabled]="formRegistro.invalid" class="btn-submit">
          Completar registro
        </button>

        @if (mensajeConfirmacion) {
          <p class="ok">{{ mensajeConfirmacion }}</p>
        }
      </form>

      @if (registros$ | async; as lista) {
        @if (lista.length > 0) {
          <div class="registered-list">
            <h3>Pilotos registrados en esta sesión ({{ lista.length }})</h3>
            <ul>
              @for (piloto of lista; track piloto.email + piloto.nickname) {
                <li><strong>{{ piloto.nickname }}</strong> ({{ piloto.plataforma }}) — {{ piloto.email }}</li>
              }
            </ul>
          </div>
        }
      }
    </section>
  `,
  styles: [`
    .registro-wrap { max-width: 540px; color: #f8fafc; }
    .sub { color: #94a3b8; }
    .form-card {
      display: flex; flex-direction: column; gap: 0.85rem;
      background: #181820; border: 1px solid #2a2a36; padding: 1.25rem; border-radius: 10px;
    }
    label { display: flex; flex-direction: column; gap: 0.35rem; font-size: 0.9rem; }
    .checkbox-row { flex-direction: row; align-items: center; gap: 0.5rem; }
    input, select {
      padding: 0.55rem 0.75rem; border-radius: 6px; border: 1px solid #334155;
      background: #0f172a; color: #f8fafc;
    }
    .error { color: #f87171; }
    .ok { color: #4ade80; font-weight: 600; margin: 0.25rem 0 0; }
    .btn-submit {
      background: #0078f2; color: #fff; border: none; padding: 0.65rem 1rem;
      border-radius: 7px; font-weight: 600; cursor: pointer;
    }
    .btn-submit:disabled { opacity: 0.45; cursor: not-allowed; }
    .registered-list { margin-top: 1.5rem; color: #cbd5e1; }
  `],
})
export class RegistroComponent {
  private readonly juegoService = inject(JuegoService);
  readonly registros$ = this.juegoService.registros$;

  modelo: RegistroJugador = {
    nickname: '',
    email: '',
    plataforma: 'PC (Windows/Linux)',
    aceptaNoticias: true,
  };

  mensajeConfirmacion = '';

  /** Valida y guarda el registro del jugador mediante JuegoService. */
  enviarFormulario(form: NgForm): void {
    if (form.invalid) {
      return;
    }
    this.juegoService.registrarJugador({ ...this.modelo });
    this.mensajeConfirmacion = `¡Registro completado para ${this.modelo.nickname}!`;
    form.resetForm({
      nickname: '',
      email: '',
      plataforma: 'PC (Windows/Linux)',
      aceptaNoticias: true,
    });
  }
}
