import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { inject } from '@angular/core';

@Component({
  imports: [ ],
  selector: 'app-register',
  styleUrl: './register.css',
  templateUrl: './register.html',
})
export class Register {
  private router=inject(Router);
  onRegister(){
    this.router.navigate(['/login'])
  }
  onCancel(){
    this.router.navigate(['/login'])
  }
}