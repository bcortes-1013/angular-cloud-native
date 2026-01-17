import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string; // URL o path a assets
}

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule],
  templateUrl: './catalog.component.html',
  styleUrls: ['./catalog.component.scss'],
})
export class CatalogComponent {
  cart: Product[] = [];
  products: Product[] = [
    {
      id: 1,
      name: 'Simplest',
      description: 'Simple hamburguesa con queso, lechuga y tomate',
      price: 4990,
      image: 'assets/img/hamburguesas/hamburguesa-1.png',
    },
    {
      id: 2,
      name: 'Doble queso',
      description: 'Doble hamburguesa con doble queso, lechuga y pepinillos',
      price: 5990,
      image: 'assets/img/hamburguesas/hamburguesa-2.png',
    },
    {
      id: 3,
      name: 'Mucho color',
      description: 'Hamburguesa ingredientes base con cebolla y salsa especial',
      price: 6990,
      image: 'assets/img/hamburguesas/hamburguesa-3.png',
    },
        {
      id: 4,
      name: 'Mega mega',
      description: 'Doble hamburguesa con cheddar, pepinillos y lechuga',
      price: 7990,
      image: 'assets/img/hamburguesas/hamburguesa-4.png',
    },
  ];

  addToCart(product: Product) {
    const existingProduct = this.cart.find(item => item.id === product.id);
    
    if (existingProduct) {
      (existingProduct as any).quantity = ((existingProduct as any).quantity || 1) + 1;
    } else {
      this.cart.push({ ...product, quantity: 1 } as any);
    }
    
    localStorage.setItem('cart', JSON.stringify(this.cart));
  }

  getCartTotal(): number {
    return this.cart.reduce((total, item) => total + item.price, 0);
  }


}