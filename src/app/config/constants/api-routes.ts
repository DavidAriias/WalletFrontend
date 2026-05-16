export class ApiRoutes {
    private static readonly BASE = '';
  
    static readonly AUTH = {
      REGISTER: `${this.BASE}/auth/register`,
      LOGIN: `${this.BASE}/auth/login`,
    };
  
    static readonly USER = {
      PROFILE: `${this.BASE}/users/me`,
    };
  
    static readonly PAYMENT_METHODS = {
      BASE: `${this.BASE}/payment-methods`,
  
      detail: (id: number) =>
        `${this.BASE}/payment-methods/${id}`,
    };
  
    static readonly AUDIT_LOGS = {
      BASE: `${this.BASE}/audit-logs`,
    };
  }