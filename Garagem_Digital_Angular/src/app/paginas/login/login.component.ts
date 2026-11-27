import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../servicos/api.service';

@Component({ selector: 'app-login', standalone: true, imports: [FormsModule], templateUrl: './login.component.html' })
export class LoginComponent {
  email = '';
  senha = '';
  mensagem = '';

  constructor(private api: ApiService, private router: Router) {}

  entrar(): void {
    this.api.buscarUsuario(this.email, this.senha).subscribe({
      next: (usuarios) => {
        if (usuarios.length > 0) {
          const usuario = usuarios[0];
          localStorage.setItem('usuarioLogado', JSON.stringify({ nome: usuario.nome, email: usuario.email, tipo: usuario.tipo }));
          if (usuario.tipo === 'admin') this.router.navigate(['/admin']);
          else this.router.navigate(['/']);
        } else {
          this.mensagem = 'E-mail ou senha incorretos.';
        }
      },
      error: () => this.mensagem = 'Não foi possível consultar a API.'
    });
  }
}