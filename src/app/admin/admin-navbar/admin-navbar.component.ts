import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-navbar',
  templateUrl: './admin-navbar.component.html',
  styleUrls: ['./admin-navbar.component.css']
})
export class AdminNavbarComponent {
  constructor(private router: Router) {}
onLogout() {
  localStorage.removeItem('user');
  localStorage.removeItem('role');
  localStorage.removeItem('isLoggedIn');
  this.router.navigate(['/admin-login']);
}

}
