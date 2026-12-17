import { ComponentFixture, TestBed } from '@angular/core/testing';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { FooterBottomComponent } from './footer-bottom.component';

describe('FooterBottomComponent', () => {
  let component: FooterBottomComponent;
  let fixture: ComponentFixture<FooterBottomComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FooterBottomComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FooterBottomComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('debería crearse y mostrar el título del proyecto', () => {
    expect(component).toBeTruthy();
    expect(fixture.nativeElement.textContent).toContain('Lentos y Curiosos');
  });

  it('debería emitir volverArriba al pulsar el botón', () => {
    const spy = vi.spyOn(component.volverArriba, 'emit');
    const btn: HTMLButtonElement = fixture.nativeElement.querySelector('button.btn-top');
    btn.click();
    expect(spy).toHaveBeenCalled();
  });
});