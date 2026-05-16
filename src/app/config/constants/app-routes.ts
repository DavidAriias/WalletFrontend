export class AppRoutes {
    static readonly AUTH = {
      LOGIN: '/login',
      REGISTER: '/register',
    };
  
    static readonly USER = {
      PROFILE: '/profile',
    };
  
    static readonly PAYMENT_METHODS = {
      LIST: '/payment-methods',
      CREATE: '/payment-methods/new',
  
      detail: (id: number) =>
        `/payment-methods/${id}`,
    };
  }