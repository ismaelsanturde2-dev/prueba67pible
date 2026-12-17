import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { describe, it, expect, beforeEach } from 'vitest';
import { AppComponent } from './app';
import { routes } from './app.routes';

describe('AppComponent', () => {
  let component: AppComponent;
  let fixture: ComponentFixture<AppComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [provideRouter(routes)],
    }).compileComponents();

    fixture = TestBed.createComponent(AppComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('debería crear el componente raíz AppComponent', () => {
    expect(component).toBeTruthy();
  });

  it('debería actualizar ultimaRutaVisitada al navegar', () => {
    component.registrarRuta('/catalogo');
    expect(component.ultimaRutaVisitada).toBe('/catalogo');
  });
});