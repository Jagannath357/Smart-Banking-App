import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {
  email = '';
  password = '';
  message = '';
  status: boolean = false;

  constructor(
    private auth: AuthService,
    private router: Router,
  ) {}

  login() {
    let result = this.auth.login(this.email, this.password, 'user');

    if (result) {
      this.message = 'Login successful!';
      this.status = true;
      localStorage.setItem('user', this.email);
      localStorage.setItem('role', 'user');
      setTimeout(() => {
        this.router.navigate(['/dashboard']);
      }, 1000);
      this.resetForm();
    } else {
      this.message = 'Invalid email or password';
      this.status = false;
    }
  }
  resetForm(){
    document.forms.namedItem('loginForm')?.reset();
  }
}
