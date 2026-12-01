import { provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { AuthService } from '../../services/auth.service';
import { Radicar } from './radicar';

describe('Radicar — recordatorio de guardar el código sin sesión', () => {
  async function crear(logueado: boolean) {
    await TestBed.configureTestingModule({
      imports: [Radicar],
      providers: [
        provideHttpClient(),
        provideRouter([]),
        { provide: AuthService, useValue: { isLoggedIn: () => logueado } },
      ],
    }).compileComponents();
    const fixture = TestBed.createComponent(Radicar);
    // Simula una PQRS ya radicada para mostrar la pantalla de confirmación.
    fixture.componentInstance.codigoGenerado.set('ABC1234567');
    fixture.detectChanges();
    return fixture;
  }

  it('muestra el recordatorio cuando NO hay sesión iniciada', async () => {
    const fixture = await crear(false);
    const rec = (fixture.nativeElement as HTMLElement).querySelector('.recordatorio');
    expect(rec).not.toBeNull();
    expect(rec?.textContent?.toLowerCase()).toContain('seguimiento');
  });

  it('no muestra el recordatorio cuando hay sesión iniciada', async () => {
    const fixture = await crear(true);
    expect((fixture.nativeElement as HTMLElement).querySelector('.recordatorio')).toBeNull();
  });
});
