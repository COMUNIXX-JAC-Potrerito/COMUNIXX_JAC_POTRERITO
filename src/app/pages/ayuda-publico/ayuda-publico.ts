import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Faq, FaqAcordeon } from '../../shared/faq-acordeon';

// Página de ayuda del portal público: manual del ciudadano + preguntas frecuentes.
@Component({
  selector: 'app-ayuda-publico',
  imports: [RouterLink, FaqAcordeon],
  templateUrl: './ayuda-publico.html',
  styleUrl: './ayuda-publico.scss',
})
export class AyudaPublico {
  // Preguntas frecuentes de la comunidad.
  readonly faqs: Faq[] = [
    {
      p: '¿Necesito una cuenta para radicar una PQRS?',
      r: 'No. Puedes radicar de forma pública o anónima sin registrarte. La cuenta solo sirve para ver todas tus solicitudes juntas en "Mis PQRS".',
    },
    {
      p: '¿Cómo le hago seguimiento a mi PQRS?',
      r: 'Con el código de seguimiento de 10 caracteres que te entrega el sistema al radicar: escríbelo en "Consultar estado". Si tienes cuenta, también aparece en "Mis PQRS".',
    },
    {
      p: 'Si marco mi PQRS como anónima, ¿pueden ver quién soy?',
      r: 'No. Tu nombre y tu contacto quedan ocultos para los dignatarios. Haces el seguimiento con tu código.',
    },
    {
      p: '¿Qué archivos puedo adjuntar?',
      r: 'Imágenes, video, audio, PDF, Word, Excel o texto, hasta 10 MB por archivo.',
    },
    {
      p: '¿Puedo responder una encuesta dos veces?',
      r: 'No. Cada persona responde una sola vez.',
    },
    {
      p: 'Olvidé mi contraseña, ¿qué hago?',
      r: 'En el inicio de sesión usa "¿Olvidaste tu contraseña?". Recibirás por correo un enlace para restablecerla; el enlace vence en una hora y sirve una sola vez.',
    },
    {
      p: '¿Desde qué dispositivo puedo entrar?',
      r: 'Desde cualquier navegador moderno (Chrome, Edge o Firefox) en celular o computador. No necesitas instalar nada.',
    },
    {
      p: '¿Mis datos están seguros?',
      r: 'Sí. Si radicas de forma anónima, tus datos no se muestran. Las contraseñas se guardan cifradas y el sistema nunca te las pedirá por otro medio.',
    },
  ];
}
