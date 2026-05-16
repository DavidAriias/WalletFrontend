export type PaymentMethodType =
  | 'card'
  | 'bank_account'
  | 'clabe';

  export type PaymentMethodTypeLabel =
  | 'Tarjeta'
  | 'Cuenta bancaria'
  | 'CLABE';
  
export const TYPE_MAP: Record<string, PaymentMethodType> = {
    Tarjeta: 'card',
    'Cuenta bancaria': 'bank_account',
    CLABE: 'clabe',
  };

  export const TYPE_LABEL: Record<PaymentMethodType, PaymentMethodTypeLabel> = {
    card: 'Tarjeta',
    bank_account: 'Cuenta bancaria',
    clabe: 'CLABE',
  };