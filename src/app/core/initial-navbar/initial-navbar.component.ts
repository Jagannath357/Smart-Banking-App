import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-initial-navbar',
  templateUrl: './initial-navbar.component.html',
  styleUrls: ['./initial-navbar.component.css']
})
export class InitialNavbarComponent {
    constructor(
      private auth: AuthService,
      private router: Router,
    ) {}
    get isLoggedIn(): boolean {
      return this.auth.isLoggedIn();
    }
    logout(){
      this.auth.logout();
      this.router.navigate(['/']);
    }
}
