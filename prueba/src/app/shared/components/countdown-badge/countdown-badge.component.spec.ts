import { ComponentFixture, TestBed } from '@angular/core/testing';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { CountdownBadgeComponent } from './countdown-badge.component';

describe('CountdownBadgeComponent', () => {
  let component: CountdownBadgeComponent;
  let fixture: ComponentFixture<CountdownBadgeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CountdownBadgeComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CountdownBadgeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('debería mostrar 180s por defecto', () => {
    expect(fixture.nativeElement.textContent).toContain('180s');
  });

  it('debería emitir true cuando activa es false y se pulsa alternar', () => {
    const spy = vi.spyOn(component.alternarEstado, 'emit');
    component.activa = false;
    component.onAlternar();
    expect(spy).toHaveBeenCalledWith(true);
  });
});
