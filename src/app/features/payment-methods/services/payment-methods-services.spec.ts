import { TestBed } from '@angular/core/testing';

import { PaymentMethodsServices } from './payment-methods-services';

describe('PaymentMethodsServices', () => {
  let service: PaymentMethodsServices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PaymentMethodsServices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
