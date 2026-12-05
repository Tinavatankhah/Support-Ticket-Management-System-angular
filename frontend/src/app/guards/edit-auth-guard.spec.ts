import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { editAuthGuard } from './edit-auth-guard';

describe('editAuthGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => editAuthGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
