import { Component, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { NavbarHeaderComponent } from './shared/components/navbar-header/navbar-header.component';
import { FooterBottomComponent } from './shared/components/footer-bottom/footer-bottom.component';

/**
 * Componente raíz de la aplicación "Lentos y Curiosos".
 * Contiene el header superior, el área de rutas y el footer inferior.
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarHeaderComponent, FooterBottomComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly router = inject(Router);
  ultimaRutaVisitada = '/';

  /** Registra la última ruta seleccionada en la barra de navegación. */
  registrarRuta(ruta: string): void {
    this.ultimaRutaVisitada = ruta;
  }

  /** Navega a la página de descarga estilo Epic Games. */
  irADescarga(): void {
    void this.router.navigate(['/descarga']);
  }

  /** Desplaza suavemente la página hacia arriba. */
  subirArriba(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}