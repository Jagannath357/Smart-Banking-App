import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class BankService {
  saveCustomer(data: any): boolean {
    let customers = this.getCustomers();

    // Check if any existing customer already has the same email
    const emailExists = customers.some(
      (customer: any) => customer.email === data.email,
    );

    if (emailExists) {
      // Return false to indicate registration failed due to duplicate email
      return false;
    }

    // If email doesn't exist, proceed to save
    customers.push(data);
    localStorage.setItem('customers', JSON.stringify(customers));
    return true; // Return true for successful registration
  }

  getCustomers() {
    return JSON.parse(localStorage.getItem('customers') || '[]');
  }
  getAdmins() {
    return JSON.parse(localStorage.getItem('admins') || '[]');
  }
  hasAccount(email: string): boolean {
    const customers = this.getCustomers();
    return customers.some((customer: any) => customer.email === email);
  }
}
