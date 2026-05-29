import { Injectable } from '@angular/core';
import { BankService } from './bank.service';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(private bank: BankService) {}
  customers: any[] = [];
  admins: any[] = [];
  login(id: any, password: any, role: any): boolean {
    this.customers = this.bank.getCustomers();
    this.admins = this.bank.getAdmins();
    // const customer = this.customers.find(c => c.email === email);
    if (role === 'user') {
      const customer = this.customers.find((c) => c.email === id);
      console.log('Customer found:', customer);
      console.log('Customer password:', customer ? customer.password : 'No customer found');
      if (customer && customer.password === password) {
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('user', id);
        localStorage.setItem('role', role);
        return true;
      }
      if (id === 'user@gmail.com' && password === '1234') {
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('user', id);
        localStorage.setItem('role', role);
        return true;
      }
    } else if (role === 'admin') {
      const admin = this.admins.find((a) => a.admin_id === id);
      console.log('Admin found:', admin);
      console.log('Admin password:', admin ? admin.password : 'No admin found');
      if (admin && admin.password === password) {
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('user', id);
        localStorage.setItem('role', role);
        return true;
      }
      if (id === 'admin@gmail.com' && password === 'admin123') {
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('user', id);
        localStorage.setItem('role', role);
        return true;
      }
    }
    if (this.isLoggedIn()) {
      this.logout();
    }
    return false;
  }

  logout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('user');
    localStorage.removeItem('role');
  }

  isLoggedIn() {
    return localStorage.getItem('isLoggedIn') === 'true';
  }
}
