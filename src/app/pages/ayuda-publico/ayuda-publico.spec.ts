import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { AyudaPublico } from './ayuda-publico';

describe('AyudaPublico', () => {
  async function crear() {
    await TestBed.configureTestingModule({
      imports: [AyudaPublico],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(AyudaPublico);
    fixture.detectChanges();
    return fixture;
  }

  it('se crea', async () => {
    const fixture = await crear();
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('muestra el manual del ciudadano (cómo radicar)', async () => {
    const fixture = await crear();
    const texto = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(texto).toContain('Radicar');
    expect(texto).toContain('código de seguimiento');
  });

  it('incluye el acordeón de preguntas frecuentes con preguntas', async () => {
    const fixture = await crear();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('app-faq-acordeon')).not.toBeNull();
    expect(el.querySelectorAll('.faq-p').length).toBeGreaterThan(0);
  });
});
