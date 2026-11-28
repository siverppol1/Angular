import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { ProduitService } from '../services/produit.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  private produitService = inject(ProduitService);

  panier = this.produitService.panier;
  totalItems = computed(() => this.panier().length);
  totalSum = computed(() =>
    this.panier().reduce((somme, produit) => somme + produit.prix, 0),
  );

  viderPanier(): void {
    this.produitService.viderPanier();
  }
}
