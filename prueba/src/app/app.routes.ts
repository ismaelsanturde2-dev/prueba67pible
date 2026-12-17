import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { CatalogoComponent } from './pages/catalogo/catalogo.component';
import { DescargaComponent } from './pages/descarga/descarga.component';
import { RegistroComponent } from './pages/registro/registro.component';
import { AboutMeComponent } from './pages/about-me/about-me.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Inicio | Lentos y Curiosos' },
  { path: 'catalogo', component: CatalogoComponent, title: 'Catálogo y Filtro | Lentos y Curiosos' },
  { path: 'descarga', component: DescargaComponent, title: 'Descargas | Lentos y Curiosos' },
  { path: 'registro', component: RegistroComponent, title: 'Registro | Lentos y Curiosos' },
  { path: 'about-me', component: AboutMeComponent, title: 'About Me | Lentos y Curiosos' },
  { path: '**', redirectTo: '' },
];
