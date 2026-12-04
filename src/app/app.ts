import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet, RouterLinkActive } from '@angular/router';
import { Login } from './features/auth/login/login';

@Component({
  imports: [RouterOutlet, RouterLink, RouterOutlet, RouterLinkActive, Login],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('smartTaskManagement');
}
