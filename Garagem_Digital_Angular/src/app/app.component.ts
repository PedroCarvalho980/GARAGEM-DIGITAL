import { Component } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterOutlet],
  templateUrl: './app.component.html'
})
export class AppComponent {
  constructor(private router: Router) {}

  usuario(): any {
    return JSON.parse(localStorage.getItem('usuarioLogado') || 'null');
  }

  sair(): void {
    localStorage.removeItem('usuarioLogado');
    this.router.navigate(['/']);
  }
}
