import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class AdminLoginComponent {
    constructor(
      private auth: AuthService,
      private router: Router,
    ) {}
    admin_id = '';
    password = '';
    message = '';
    status: boolean = false;
  
    onLogin(): void {
      this.message = '';
      this.status = false;
      if (!this.admin_id.trim() || !this.password.trim()) {
        this.message = 'Admin ID and password are required.';
        this.status = false;
        return;
      }
      let result = this.auth.login(this.admin_id, this.password, 'admin');
      if (result) {
        this.message = 'Login successful!';
        this.status = true;
        localStorage.setItem('user', this.admin_id);
        localStorage.setItem('role', 'admin');
        setTimeout(() => {
          this.router.navigate(['/admin']);
        }, 1000);
        this.resetForm();
      } else {
        this.message = 'Invalid Admin credentials.';
        this.status = false;
      }
    }
    resetForm() {
      document.forms.namedItem('loginForm')?.reset();
    }
}
