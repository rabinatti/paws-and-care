import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { selfOnlyGuard } from './self-only-guard';

describe('selfOnlyGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => selfOnlyGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
