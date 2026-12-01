import { Component, Input, signal } from '@angular/core';

// Una pregunta frecuente: la pregunta y su respuesta.
export interface Faq {
  p: string; // pregunta
  r: string; // respuesta
}

// Lista de preguntas frecuentes en forma de acordeón: solo una abierta a la vez.
// Es un componente de presentación: recibe las FAQ y no sabe de qué panel vienen.
@Component({
  selector: 'app-faq-acordeon',
  template: `
    <div class="faq">
      @for (faq of faqs; track faq.p; let i = $index) {
        <div class="faq-item" [class.abierta]="abierta() === i">
          <button
            type="button"
            class="faq-p"
            (click)="alternar(i)"
            [attr.aria-expanded]="abierta() === i"
          >
            <span>{{ faq.p }}</span>
            <span class="signo" aria-hidden="true">{{ abierta() === i ? '−' : '+' }}</span>
          </button>
          @if (abierta() === i) {
            <p class="faq-r">{{ faq.r }}</p>
          }
        </div>
      }
    </div>
  `,
  styles: [
    `
      .faq {
        border: 1px solid var(--gris-borde);
        border-radius: 8px;
        overflow: hidden;
        background: var(--superficie);
      }
      .faq-item {
        border-bottom: 1px solid var(--gris-borde);
      }
      .faq-item:last-child {
        border-bottom: none;
      }
      .faq-p {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        text-align: left;
        background: transparent;
        color: var(--texto);
        font-size: 0.95rem;
        font-weight: 600;
        padding: 14px 16px;
        border-radius: 0;
      }
      .faq-p:hover:not(:disabled) {
        background: var(--primario-suave);
      }
      .faq-item.abierta .faq-p {
        color: var(--primario-osc);
      }
      .signo {
        flex-shrink: 0;
        font-size: 1.2rem;
        line-height: 1;
        color: var(--primario);
      }
      .faq-r {
        margin: 0;
        padding: 0 16px 16px;
        color: var(--texto-suave);
        font-size: 0.9rem;
        line-height: 1.55;
      }
    `,
  ],
})
export class FaqAcordeon {
  // Las preguntas a mostrar (las aporta cada panel).
  @Input({ required: true }) faqs: Faq[] = [];

  // Índice de la pregunta abierta, o null si todas están cerradas.
  readonly abierta = signal<number | null>(null);

  // Abre la pregunta tocada; si ya estaba abierta, la cierra (acordeón).
  alternar(i: number) {
    this.abierta.update((actual) => (actual === i ? null : i));
  }
}
