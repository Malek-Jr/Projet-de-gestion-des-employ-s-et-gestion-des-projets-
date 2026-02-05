import { TestBed } from '@angular/core/testing';

import { TunisiaService } from './tunisia.service';

describe('TunisiaService', () => {
  let service: TunisiaService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TunisiaService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
