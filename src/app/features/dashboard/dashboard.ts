import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Layout } from '../../core/layout/layout';

@Component({
  imports: [RouterLink],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard {}
