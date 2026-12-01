import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { Pqrs } from '../../models/pqrs.model';
import { PqrsService } from '../../services/pqrs.service';
import { MisPqrs } from './mis-pqrs';

function pqrs(datos: Partial<Pqrs>): Pqrs {
  return {
    id: 1,
    codigo_seguimiento: 'COD1234567',
    tipo: 'Queja',
    asunto: 'Asunto',
    descripcion: 'Descripción',
    estado: 'Nueva',
    ...datos,
  } as unknown as Pqrs;
}

describe('MisPqrs — reclamar PQRS radicadas sin sesión', () => {
  async function crear(fake: Partial<PqrsService>) {
    await TestBed.configureTestingModule({
      imports: [MisPqrs],
      providers: [{ provide: PqrsService, useValue: fake }],
    }).compileComponents();
    const fixture = TestBed.createComponent(MisPqrs);
    fixture.detectChanges();
    return fixture;
  }

  it('muestra el aviso de reclamo cuando hay PQRS con tu correo', async () => {
    const fake = {
      mias: () => of([]),
      reclamables: () => of([pqrs({ id: 9, asunto: 'Radiqué sin sesión' })]),
      reclamar: () => of({ reclamadas: 1 }),
    } as unknown as PqrsService;
    const el = (await crear(fake)).nativeElement as HTMLElement;
    expect(el.querySelector('.reclamo')).not.toBeNull();
    expect(el.textContent).toContain('Radiqué sin sesión');
  });

  it('no muestra el aviso cuando no hay reclamables', async () => {
    const fake = {
      mias: () => of([]),
      reclamables: () => of([]),
      reclamar: () => of({ reclamadas: 0 }),
    } as unknown as PqrsService;
    const el = (await crear(fake)).nativeElement as HTMLElement;
    expect(el.querySelector('.reclamo')).toBeNull();
  });

  it('al agregar: llama a reclamar, oculta el aviso y recarga Mis PQRS', async () => {
    const miasSpy = jasmine.createSpy('mias').and.returnValue(of([]));
    const reclamarSpy = jasmine.createSpy('reclamar').and.returnValue(of({ reclamadas: 1 }));
    const fake = {
      mias: miasSpy,
      reclamables: () => of([pqrs({ id: 9 })]),
      reclamar: reclamarSpy,
    } as unknown as PqrsService;

    const fixture = await crear(fake);
    const el = fixture.nativeElement as HTMLElement;
    const boton = el.querySelector('.reclamo button') as HTMLButtonElement;
    expect(boton).not.toBeNull();

    boton.click();
    fixture.detectChanges();

    expect(reclamarSpy).toHaveBeenCalled();
    expect(el.querySelector('.reclamo')).toBeNull();
    expect(miasSpy).toHaveBeenCalledTimes(2); // ngOnInit + tras reclamar
  });
});
