import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, Router, RouterStateSnapshot } from '@angular/router';

import { AuthService } from '../services/auth.service';
import { sesionGuard } from './sesion.guard';

describe('sesionGuard', () => {
  function ejecutar(token: string | null) {
    const navigate = jasmine.createSpy('navigate');
    TestBed.configureTestingModule({
      providers: [
        { provide: AuthService, useValue: { getToken: () => token } },
        { provide: Router, useValue: { navigate } },
      ],
    });
    const resultado = TestBed.runInInjectionContext(() =>
      sesionGuard({} as ActivatedRouteSnapshot, {} as RouterStateSnapshot),
    );
    return { resultado, navigate };
  }

  it('deja pasar cuando hay sesión iniciada', () => {
    const { resultado, navigate } = ejecutar('un-token');
    expect(resultado).toBe(true);
    expect(navigate).not.toHaveBeenCalled();
  });

  it('redirige al login cuando no hay sesión', () => {
    const { resultado, navigate } = ejecutar(null);
    expect(resultado).toBe(false);
    expect(navigate).toHaveBeenCalledWith(['/login']);
  });
});
