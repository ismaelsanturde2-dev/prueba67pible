import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { NavbarHeaderComponent } from './navbar-header.component';

describe('NavbarHeaderComponent', () => {
  let component: NavbarHeaderComponent;
  let fixture: ComponentFixture<NavbarHeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavbarHeaderComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(NavbarHeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('debería crearse y mostrar el título de marca', () => {
    expect(component).toBeTruthy();
    expect(fixture.nativeElement.textContent).toContain('LENTOS & CURIOSOS');
  });

  it('debería emitir accionPrincipalClick al pulsar el botón', () => {
    const spy = vi.spyOn(component.accionPrincipalClick, 'emit');
    const btn: HTMLButtonElement = fixture.nativeElement.querySelector('button.btn-cta');
    btn.click();
    expect(spy).toHaveBeenCalled();
  });
});
