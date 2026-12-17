import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CatalogoComponent } from './catalogo.component';

describe('CatalogoComponent', () => {
  let component: CatalogoComponent;
  let fixture: ComponentFixture<CatalogoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CatalogoComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CatalogoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('debería filtrar correctamente por categoría y texto de búsqueda', () => {
    component.seleccionarCategoria('Vehiculos');
    component.textoBusqueda = 'Fiat';
    const resultados = component.elementosFiltrados;

    expect(resultados.length).toBe(1);
    expect(resultados[0].titulo).toContain('Fiat 500');
  });
});