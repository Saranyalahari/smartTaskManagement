import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { inject } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  private router = inject(Router);

  onLogin(){
    // API call to validate user
    this.router.navigate(['/dashboard'])
  }

  onRegister(){
    // API call to validate user
    this.router.navigateByUrl('/register');
  }

  ForgotPassword(){
    this.router.navigateByUrl('/forgot-password')
  }
}