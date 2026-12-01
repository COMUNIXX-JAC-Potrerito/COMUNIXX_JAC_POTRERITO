import { TestBed } from '@angular/core/testing';

import { FaqAcordeon } from './faq-acordeon';

describe('FaqAcordeon', () => {
  const faqs = [
    { p: '¿Pregunta uno?', r: 'Respuesta uno.' },
    { p: '¿Pregunta dos?', r: 'Respuesta dos.' },
  ];

  async function crear() {
    await TestBed.configureTestingModule({ imports: [FaqAcordeon] }).compileComponents();
    const fixture = TestBed.createComponent(FaqAcordeon);
    fixture.componentRef.setInput('faqs', faqs);
    fixture.detectChanges();
    return fixture;
  }

  it('muestra una pregunta por cada FAQ, con las respuestas cerradas', async () => {
    const fixture = await crear();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelectorAll('.faq-p').length).toBe(2);
    expect(el.querySelector('.faq-r')).toBeNull();
  });

  it('abre una pregunta al pulsarla y la cierra al volver a pulsarla', async () => {
    const fixture = await crear();
    const el = fixture.nativeElement as HTMLElement;
    const primera = el.querySelector('.faq-p') as HTMLButtonElement;

    primera.click();
    fixture.detectChanges();
    expect(el.querySelector('.faq-r')?.textContent).toContain('Respuesta uno.');
    expect(primera.getAttribute('aria-expanded')).toBe('true');

    primera.click();
    fixture.detectChanges();
    expect(el.querySelector('.faq-r')).toBeNull();
    expect(primera.getAttribute('aria-expanded')).toBe('false');
  });

  it('solo mantiene una pregunta abierta a la vez (acordeón)', async () => {
    const fixture = await crear();
    const el = fixture.nativeElement as HTMLElement;
    const botones = el.querySelectorAll('.faq-p');

    (botones[0] as HTMLButtonElement).click();
    fixture.detectChanges();
    (botones[1] as HTMLButtonElement).click();
    fixture.detectChanges();

    const respuestas = el.querySelectorAll('.faq-r');
    expect(respuestas.length).toBe(1);
    expect(respuestas[0].textContent).toContain('Respuesta dos.');
  });
});
