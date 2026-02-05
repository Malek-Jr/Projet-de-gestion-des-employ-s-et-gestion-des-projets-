import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { probGuard } from './prob.guard';

describe('probGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => probGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
