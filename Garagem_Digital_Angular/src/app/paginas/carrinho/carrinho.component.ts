import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { Router } from '@angular/router';
import { ApiService } from '../../servicos/api.service';
import { Pedido, Produto } from '../../models';

@Component({ selector: 'app-carrinho', standalone: true, imports: [CommonModule, CurrencyPipe], templateUrl: './carrinho.component.html' })
export class CarrinhoComponent implements OnInit {
  produtos: Produto[] = [];
  mensagem = '';

  constructor(private api: ApiService, private router: Router) {}

  ngOnInit(): void {
    this.carregar();
  }

  carregar(): void {
    this.produtos = JSON.parse(localStorage.getItem('carrinho') || '[]');
  }

  get total(): number {
    return this.produtos.reduce((soma, produto) => soma + Number(produto.preco), 0);
  }

  remover(posicao: number): void {
    this.produtos.splice(posicao, 1);
    localStorage.setItem('carrinho', JSON.stringify(this.produtos));
  }

  finalizar(): void {
    const usuario = JSON.parse(localStorage.getItem('usuarioLogado') || 'null');
    if (!usuario) {
      this.mensagem = 'Faça login antes de finalizar a compra.';
      return;
    }
    if (this.produtos.length === 0) {
      this.mensagem = 'Adicione um veículo ao carrinho.';
      return;
    }
    const pedido: Pedido = { cliente: usuario.email, produtos: this.produtos, total: this.total, data: new Date().toLocaleString('pt-BR') };
    this.api.salvarPedido(pedido).subscribe({
      next: () => {
        localStorage.removeItem('carrinho');
        this.produtos = [];
        this.mensagem = 'Compra finalizada! Pedido salvo na API.';
      },
      error: () => this.mensagem = 'Não foi possível salvar o pedido.'
    });
  }
}