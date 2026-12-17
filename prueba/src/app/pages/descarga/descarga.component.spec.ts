import { ComponentFixture, TestBed } from '@angular/core/testing';
import { describe, it, expect, beforeEach } from 'vitest';
import { DescargaComponent } from './descarga.component';

describe('DescargaComponent', () => {
  let component: DescargaComponent;
  let fixture: ComponentFixture<DescargaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DescargaComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DescargaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('debería actualizar estadoDescarga al seleccionar un paquete', () => {
    const item = component.ediciones[0];
    component.iniciarDescarga(item);
    expect(component.estadoDescarga).toContain(item.titulo);
  });
});
