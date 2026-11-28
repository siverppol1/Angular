import { Component, computed, inject } from '@angular/core';
import { Produit, ProduitService } from '../services/produit.service';
import { ProduitCard } from '../produit-card/produit-card';

@Component({
  selector: 'app-catalogue',
  imports: [ProduitCard],
  templateUrl: './catalogue.html',
  styleUrl: './catalogue.scss',
})
export class Catalogue {
  private produitService = inject(ProduitService);

  produits = this.produitService.produits;
  panier = this.produitService.panier;
  totalItems = computed(() => this.panier().length);
  totalSomme = computed(() =>
    this.panier().reduce((somme, produit) => somme + produit.prix, 0),
  );

  ajouter(produit: Produit): void {
    this.produitService.ajouterAuPanier(produit);
  }
}
