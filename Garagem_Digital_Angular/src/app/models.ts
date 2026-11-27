export interface Produto {
  id: number;
  nome: string;
  ano: number;
  km: string;
  cidade: string;
  preco: number;
  imagem: string;
}

export interface Usuario {
  id?: number;
  nome: string;
  email: string;
  senha: string;
  tipo: string;
}

export interface Pedido {
  id?: number;
  cliente: string;
  produtos: Produto[];
  total: number;
  data: string;
}