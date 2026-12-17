import { ComponentFixture, TestBed } from '@angular/core/testing';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { GameCardComponent } from './game-card.component';
import { ElementoJuego } from '../../../core/models/juego.model';

describe('GameCardComponent', () => {
  let component: GameCardComponent;
  let fixture: ComponentFixture<GameCardComponent>;

  const mockElemento: ElementoJuego = {
    id: 1,
    titulo: 'Fiat 500 Low-Poly',
    categoria: 'Vehiculos',
    velocidadMaxKmh: 98,
    tiempoLimiteSegundos: 180,
    destacado: true,
    descripcion: 'Escapa de la policía en 3 minutos.',
    etiquetaEstado: 'Activo',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GameCardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(GameCardComponent);
    component = fixture.componentInstance;
    component.elemento = mockElemento;
    fixture.detectChanges();
  });

  it('debería mostrar el título y formatear 180s como 3:00', () => {
    expect(component.formatearSegundos(180)).toBe('3:00');
    expect(fixture.nativeElement.textContent).toContain('Fiat 500 Low-Poly');
  });

  it('debería emitir elementoSeleccionado al pulsar el botón', () => {
    const spy = vi.spyOn(component.elementoSeleccionado, 'emit');
    const btn: HTMLButtonElement = fixture.nativeElement.querySelector('button.btn-select');
    btn.click();
    expect(spy).toHaveBeenCalledWith(mockElemento);
  });
});
