// admin-login.ts
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-admin-login',
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-login.html',
})
export class AdminLogin {
  private auth = inject(AuthService);
  private router = inject(Router);

  email = '';
  password = '';
  loading = false;
  error = '';

  submit() {
    this.error = '';
    this.loading = true;
    this.auth.login(this.email, this.password).subscribe({
      next: (res) => {
        this.loading = false;
        if (res.role === 'SUPER_ADMIN') {
          this.router.navigate(['/admin']);
        } else {
          this.auth.logout();
          this.error = 'This account does not have SUPER_ADMIN privileges.';
        }
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message || 'Admin login failed.';
      },
    });
  }
}