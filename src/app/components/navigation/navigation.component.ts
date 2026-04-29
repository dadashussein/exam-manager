import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navigation',
  imports: [RouterLink, RouterLinkActive],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav class="navigation">
      <a routerLink="/courses" routerLinkActive="active">Dərslər</a>
      <a routerLink="/students" routerLinkActive="active">Şagirdlər</a>
      <a routerLink="/exams" routerLinkActive="active">İmtahanlar</a>
    </nav>
  `,
  styles: [`
    .navigation {
      display: flex;
      gap: 0;
      background-color: #34495e;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    a {
      padding: 1rem 1.5rem;
      text-decoration: none;
      color: #ecf0f1;
      font-weight: 500;
      transition: background-color 0.2s;
      border-bottom: 3px solid transparent;
    }

    a:hover {
      background-color: #2c3e50;
    }

    a.active {
      background-color: #3498db;
      border-bottom-color: #2980b9;
    }
  `]
})
export class NavigationComponent {}
