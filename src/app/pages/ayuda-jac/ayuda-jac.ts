import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Faq, FaqAcordeon } from '../../shared/faq-acordeon';

// Página de ayuda del panel JAC: manual del dignatario + preguntas frecuentes.
@Component({
  selector: 'app-ayuda-jac',
  imports: [RouterLink, FaqAcordeon],
  templateUrl: './ayuda-jac.html',
  styleUrl: './ayuda-jac.scss',
})
export class AyudaJac {
  // Preguntas frecuentes de los dignatarios.
  readonly faqs: Faq[] = [
    {
      p: '¿Por qué no veo la opción "Usuarios"?',
      r: 'Solo el superadministrador administra usuarios, roles y comisiones. Con rol de administrador no aparece esa opción.',
    },
    {
      p: '¿Puedo cambiar el comité de una PQRS ya asignada?',
      r: 'No. Una vez asignado el comité, solo un superadministrador puede corregirlo.',
    },
    {
      p: 'Respondí una PQRS con un error, ¿puedo corregirla?',
      r: 'Sí, tienes 5 minutos para editar tu respuesta. Pasado ese tiempo, la respuesta queda en firme.',
    },
    {
      p: '¿Cuándo pasa una PQRS a "En proceso"?',
      r: 'Automáticamente cuando escribes la primera respuesta. Luego puedes cambiarla a "En espera" o "Finalizada".',
    },
    {
      p: 'Si respondo una PQRS, ¿se entera el ciudadano?',
      r: 'Si dejó un correo de contacto, el sistema le avisa por correo. Si la PQRS es anónima, no se revela su identidad.',
    },
    {
      p: '¿Qué pasa al acercarse el plazo legal de una PQRS?',
      r: 'El sistema avisa a la comisión 5 días hábiles antes del vencimiento y el día en que vence. El plazo es de 15 días hábiles, contando los festivos de Colombia.',
    },
    {
      p: '¿Cómo envío un boletín a la comunidad?',
      r: 'Desde Comunicaciones / Envíos eliges el público destinatario y redactas el correo. El envío es manual.',
    },
    {
      p: '¿La sesión se cierra sola?',
      r: 'Sí. Por seguridad, la sesión se cierra tras 15 minutos sin actividad; solo vuelves a iniciar sesión.',
    },
  ];
}
