import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
})
export class AdminDashboardComponent {
  users = [
    {
      name: 'Rahul Sharma',
      account: '10024567',
      balance: 55000,
      email: 'rahul@gmail.com',
    },
    {
      name: 'Priya Verma',
      account: '10024568',
      balance: 72000,
      email: 'priya@gmail.com',
    },
    {
      name: 'Amit Kumar',
      account: '10024569',
      balance: 35000,
      email: 'amit@gmail.com',
    },
    {
      name: 'Sneha Patel',
      account: '10024570',
      balance: 91000,
      email: 'sneha@gmail.com',
    },
  ];
}
