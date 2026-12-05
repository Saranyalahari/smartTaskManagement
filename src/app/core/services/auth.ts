import { Injectable, inject } from '@angular/core';

import {
  Auth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  user
} from '@angular/fire/auth';

import { Observable } from 'rxjs';
import { User as FirebaseUser } from '@angular/fire/auth';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private auth = inject(Auth);

  // Track logged-in user
  authState(): Observable<FirebaseUser | null> {
    return user(this.auth);
  }

  // Register
  register(email: string, password: string) {
    return createUserWithEmailAndPassword(
      this.auth,
      email,
      password
    );
  }

  // Login
  login(email: string, password: string) {
    return signInWithEmailAndPassword(
      this.auth,
      email,
      password
    );
  }

  // Logout
  logout() {
    return signOut(this.auth);
  }

  // Forgot password
  forgotPassword(email: string) {
    return sendPasswordResetEmail(
      this.auth,
      email
    );
  }

  // Get current user
  getCurrentUser() {
    return this.auth.currentUser;
  }
}