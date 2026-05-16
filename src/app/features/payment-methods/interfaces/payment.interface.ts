export interface PaymentMethod {
    id: number;
    type: string;
    alias: string;
    institution: string;
    currency: string;
    masked_identifier: string;
    is_active: boolean;
  }
  
  export interface CreatePaymentMethod {
    type: string;
    alias: string;
    institution: string;
    currency: string;
    identifier: string;
  }
  