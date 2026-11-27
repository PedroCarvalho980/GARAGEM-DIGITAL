import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../servicos/api.service';

@Component({ selector: 'app-cadastro', standalone: true, imports: [FormsModule], templateUrl: './cadastro.component.html' })
export class CadastroComponent {
  nome = '';
  email = '';
  senha = '';
  mensagem = '';

  constructor(private api: ApiService) {}

  cadastrar(): void {
    if (!this.nome || !this.email || !this.senha) {
      this.mensagem = 'Preencha todos os campos.';
      return;
    }
    this.api.cadastrarUsuario({ nome: this.nome, email: this.email, senha: this.senha, tipo: 'cliente' }).subscribe({
      next: () => {
        this.mensagem = 'Cadastro realizado com sucesso!';
        this.nome = '';
        this.email = '';
        this.senha = '';
      },
      error: () => this.mensagem = 'Não foi possível realizar o cadastro.'
    });
  }
}