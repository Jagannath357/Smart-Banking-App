import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { BankService } from 'src/app/services/bank.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css'],
})
export class RegisterComponent {
  customers: any = [];
  newCustomer: any = {};
  fullName: string = '';
  fatherName: string = '';
  gender: string = '';
  dob: Date = new Date();

  email: string = '';
  mobile: string = '';
  aadhaarNumber: string = '';
  panNumber: string = '';
  address: string = '';
  password: string = '';
  message = '';
  status: boolean = false;

  constructor(private bank: BankService, private router: Router) {}

  register() {
    this.newCustomer['name'] = this.fullName;
    this.newCustomer['email'] = this.email;
    this.newCustomer['mobile'] = this.mobile;
    this.newCustomer['aadhaar'] = this.aadhaarNumber;
    this.newCustomer['address'] = this.address;
    this.newCustomer['dob'] = this.dob;
    this.newCustomer['fatherName'] = this.fatherName;
    this.newCustomer['gender'] = this.gender;
    this.newCustomer['panNum'] = this.panNumber;
    this.newCustomer['password'] = this.password;
    console.log(this.newCustomer);
    for (let key in this.newCustomer) {
      
      if (
        this.newCustomer[key] === '' ||
        this.newCustomer[key] === null ||
        this.newCustomer[key] === undefined
      ) {
        this.message = 'Please fill all the fields to Register';
        this.status = false;
        return;
      }
    }
    this.customers = this.bank.getCustomers();
    console.log(this.customers);
    let success = this.bank.saveCustomer(this.newCustomer);

    if (success) {
      setTimeout(() => {
        this.router.navigate(['/account-create']);
      }, 1000);
      this.message = 'Customer Registered Successfully';
      this.status = true;
    } else {
      // alert('Registration failed: This email is already registered.');
      this.message = 'Registration failed: This email is already registered.';
      this.status = false;
    }    
  }
  resetForm() {
    document.forms.namedItem('registerForm')?.reset();
  }
}