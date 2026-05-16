export class AppStorage {
    static set(key: string, value: any): void {
      sessionStorage.setItem(key, JSON.stringify(value));
    }
  
    static get<T>(key: string): T | null {
      const item = sessionStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    }
  
    static remove(key: string): void {
      sessionStorage.removeItem(key);
    }
  }