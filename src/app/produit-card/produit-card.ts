import { CurrencyPipe } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { Produit } from '../services/produit.service';

@Component({
  selector: 'app-produit-card',
  imports: [CurrencyPipe],
  templateUrl: './produit-card.html',
  styleUrl: './produit-card.scss',
})
export class ProduitCard {
  produit = input.required<Produit>();
  ajouter = output<Produit>();
}
