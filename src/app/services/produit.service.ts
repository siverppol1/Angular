import { Injectable, signal } from '@angular/core';

export interface Produit {
  nom: string;
  description: string;
  prix: number;
}

@Injectable({
  providedIn: 'root',
})
export class ProduitService {
  produits = signal<Produit[]>([
    { nom: 'Clavier', description: 'Clavier sans fil', prix: 49.99 },
    { nom: 'Souris', description: 'Souris ergonomique', prix: 24.99 },
    { nom: 'Écran', description: 'Écran 24 pouces', prix: 149.99 },
  ]);

  panier = signal<Produit[]>([]);

  ajouterAuPanier(produit: Produit): void {
    this.panier.update((articles) => [...articles, produit]);
  }
  viderPanier(): void {
    this.panier.set([]);
  }
}
