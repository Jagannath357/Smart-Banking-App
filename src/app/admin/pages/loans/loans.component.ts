import { Component } from '@angular/core';

@Component({
  selector: 'app-loans',
  templateUrl: './loans.component.html',
  styleUrls: ['./loans.component.css'],
})
export class LoansComponent {
  loans = [
    { name: 'Home Loan', amount: 2500000, status: 'Approved' },
    { name: 'Car Loan', amount: 800000, status: 'Pending' },
    { name: 'Education Loan', amount: 600000, status: 'Approved' },
  ];
}
