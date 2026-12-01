import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { AyudaJac } from './ayuda-jac';

describe('AyudaJac', () => {
  async function crear() {
    await TestBed.configureTestingModule({
      imports: [AyudaJac],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(AyudaJac);
    fixture.detectChanges();
    return fixture;
  }

  it('se crea', async () => {
    const fixture = await crear();
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('muestra el manual del dignatario (gestión de PQRS)', async () => {
    const fixture = await crear();
    const texto = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(texto).toContain('Entrantes');
    expect(texto).toContain('comité');
  });

  it('incluye el acordeón de preguntas frecuentes con preguntas', async () => {
    const fixture = await crear();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('app-faq-acordeon')).not.toBeNull();
    expect(el.querySelectorAll('.faq-p').length).toBeGreaterThan(0);
  });
});
