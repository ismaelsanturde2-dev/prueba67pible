import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NgForm } from '@angular/forms';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { RegistroComponent } from './registro.component';
import { JuegoService } from '../../core/services/juego.service';

describe('RegistroComponent', () => {
  let component: RegistroComponent;
  let fixture: ComponentFixture<RegistroComponent>;
  let servicio: JuegoService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistroComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(RegistroComponent);
    component = fixture.componentInstance;
    servicio = TestBed.inject(JuegoService);
    fixture.detectChanges();
  });

  it('debería registrar un piloto cuando el formulario es válido', () => {
    const spy = vi.spyOn(servicio, 'registrarJugador');
    component.modelo = {
      nickname: 'Piloto500',
      email: 'piloto@ejemplo.com',
      plataforma: 'PC (Windows/Linux)',
      aceptaNoticias: true,
    };
    const mockForm = { invalid: false, resetForm: vi.fn() } as unknown as NgForm;

    component.enviarFormulario(mockForm);

    expect(spy).toHaveBeenCalled();
    expect(component.mensajeConfirmacion).toContain('Piloto500');
  });
});
