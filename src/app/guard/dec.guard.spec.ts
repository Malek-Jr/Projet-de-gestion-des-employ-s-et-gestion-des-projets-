import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { decGuard } from './dec.guard';

describe('decGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => decGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
