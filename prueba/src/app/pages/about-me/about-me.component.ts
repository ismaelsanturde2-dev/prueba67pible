import { Component } from '@angular/core';

/**
 * Página "About Me" con contexto del desarrollador (2º DAM) y del proyecto "Lentos y Curiosos".
 */
@Component({
  selector: 'app-about-me',
  standalone: true,
  template: `
    <section class="about-card">
      <h2>About Me</h2>
      <p>
        Soy estudiante de <strong>2º de DAM (Desarrollo de Aplicaciones Multiplataforma)</strong>.
        Esta aplicación Angular desarrolla la práctica de <em>Ampliación de Desarrollo de Interfaces (RA1)</em>
        alrededor de <strong>Lentos y Curiosos</strong>: un videojuego arcade en estética <strong>low-poly</strong>
        donde un <strong>Fiat 500</strong> antiguo debe huir de un coche de policía durante <strong>3 minutos</strong>.
      </p>
      <ul>
        <li><strong>Estructura:</strong> arquitectura modular con carpetas core, shared y pages.</li>
        <li><strong>Interfaz:</strong> diseño oscuro inspirado en la tienda y lanzador de Epic Games.</li>
        <li><strong>Calidad:</strong> documentación en código, pruebas unitarias y compilación limpia con ng build.</li>
      </ul>
    </section>
  `,
  styles: [`
    .about-card {
      background: #181820; border: 1px solid #2a2a36; border-radius: 10px;
      padding: 1.5rem; color: #f8fafc; max-width: 720px; line-height: 1.6;
    }
    ul { color: #cbd5e1; }
  `],
})
export class AboutMeComponent {}
