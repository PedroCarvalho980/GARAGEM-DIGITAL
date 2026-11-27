import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../servicos/api.service';
import { Produto } from '../../models';

@Component({
  selector: 'app-inicio', standalone: true,
  imports: [CommonModule, FormsModule, CurrencyPipe],
  templateUrl: './inicio.component.html'
})
export class InicioComponent implements OnInit {
  produtos: Produto[] = [];
  busca = '';
  erro = '';

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.listarProdutos().subscribe({
      next: (dados) => this.produtos = dados,
      error: () => this.erro = 'Não foi possível carregar os veículos. Verifique se a API está ligada.'
    });
  }

  adicionar(produto: Produto): void {
    const carrinho: Produto[] = JSON.parse(localStorage.getItem('carrinho') || '[]');
    carrinho.push(produto);
    localStorage.setItem('carrinho', JSON.stringify(carrinho));
    alert('Veículo adicionado ao carrinho!');
  }

  get produtosFiltrados(): Produto[] {
    return this.produtos.filter(p => p.nome.toLowerCase().includes(this.busca.toLowerCase()));
  }
}