import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Pedido, Produto, Usuario } from '../models';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private url = 'https://garagem-digital-api.onrender.com';

  constructor(private http: HttpClient) {}

  listarProdutos(): Observable<Produto[]> {
    return this.http.get<Produto[]>(this.url + '/produtos');
  }

  adicionarProduto(produto: Produto): Observable<Produto> {
    return this.http.post<Produto>(this.url + '/produtos', { nome: produto.nome, ano: produto.ano, km: produto.km, cidade: produto.cidade, preco: produto.preco, imagem: produto.imagem });
  }

  atualizarProduto(id: number, produto: Produto): Observable<Produto> {
    return this.http.put<Produto>(this.url + '/produtos/' + id, produto);
  }

  excluirProduto(id: number): Observable<void> {
    return this.http.delete<void>(this.url + '/produtos/' + id);
  }

  cadastrarUsuario(usuario: Usuario): Observable<Usuario> {
    return this.http.post<Usuario>(this.url + '/usuarios', usuario);
  }

  buscarUsuario(email: string, senha: string): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(this.url + '/usuarios?email=' + email + '&senha=' + senha);
  }

  salvarPedido(pedido: Pedido): Observable<Pedido> {
    return this.http.post<Pedido>(this.url + '/pedidos', pedido);
  }
}