import { Component } from '@angular/core';
import { Login } from '../auth/login/login';
import { Layout } from '../../core/layout/layout';

@Component({
  imports: [Layout],
  selector: 'app-settings',
  styleUrl: './settings.css',
  templateUrl: './settings.html',
})
export class Settings {}
