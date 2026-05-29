import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css'],
})
export class UsersComponent implements OnInit {
  users: any[] = [];
  searchText: string = '';

  ngOnInit(): void {
    const data = localStorage.getItem('users');
    this.users = data ? JSON.parse(data) : [];
  }

  get filteredUsers() {
    return this.users.filter((user) =>
      user.name.toLowerCase().includes(this.searchText.toLowerCase()),
    );
  }
}