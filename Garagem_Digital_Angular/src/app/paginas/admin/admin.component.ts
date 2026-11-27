import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../servicos/api.service';
import { Produto } from '../../models';

@Component({ selector: 'app-admin', standalone: true, imports: [CommonModule, FormsModule, CurrencyPipe], templateUrl: './admin.component.html' })
export class AdminComponent implements OnInit {
  produtos: Produto[] = [];
  id = 0;
  nome = '';
  ano = 2024;
  km = '';
  cidade = '';
  preco = 0;
  imagem = '';
  mensagem = '';

  constructor(private api: ApiService, private router: Router) {}

  ngOnInit(): void {
    const usuario = JSON.parse(localStorage.getItem('usuarioLogado') || 'null');
    if (!usuario || usuario.tipo !== 'admin') {
      this.router.navigate(['/login']);
      return;
    }
    this.carregar();
  }

  carregar(): void {
    this.api.listarProdutos().subscribe(dados => this.produtos = dados);
  }

  salvar(): void {
    const produto: Produto = { id: this.id || 0, nome: this.nome, ano: this.ano, km: this.km, cidade: this.cidade, preco: this.preco, imagem: this.imagem || 'https://placehold.co/600x350?text=Veiculo' };
    if (!this.nome || !this.km || !this.cidade || this.preco <= 0) {
      this.mensagem = 'Preencha os campos corretamente.';
      return;
    }
    if (this.id) {
      this.api.atualizarProduto(this.id, produto).subscribe(() => {
        this.mensagem = 'Veículo atualizado!';
        this.limpar();
        this.carregar();
      });
    } else {
      this.api.adicionarProduto(produto).subscribe(() => {
        this.mensagem = 'Veículo cadastrado!';
        this.limpar();
        this.carregar();
      });
    }
  }

  editar(produto: Produto): void {
    this.id = produto.id;
    this.nome = produto.nome;
    this.ano = produto.ano;
    this.km = produto.km;
    this.cidade = produto.cidade;
    this.preco = produto.preco;
    this.imagem = produto.imagem;
  }

  excluir(id: number): void {
    if (confirm('Deseja excluir este veículo?')) {
      this.api.excluirProduto(id).subscribe(() => this.carregar());
    }
  }

  limpar(): void {
    this.id = 0;
    this.nome = '';
    this.ano = 2024;
    this.km = '';
    this.cidade = '';
    this.preco = 0;
    this.imagem = '';
  }
}