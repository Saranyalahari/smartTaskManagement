import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './forgot-password.html',
  styleUrl: './forgot-password.css'
})
export class ForgotPassword {
  private router = inject(Router);

  email = '';
  submitted = false;

  onResetPassword() {
    if (!this.email.trim()) return;
    // Call your password reset API/service here
    this.submitted = true;
  }

  backToLogin() {
    this.router.navigate(['/login']);
  }
}
