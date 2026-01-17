import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { DefaultBackendService } from '../../service/default-backend.service';
import { MsalService } from '@azure/msal-angular';

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss']
})
export class CartComponent implements OnInit {
  cart: CartItem[] = [];

    responseBackend!: object;
  
    constructor(private authService: MsalService,private http: HttpClient, private backendService: DefaultBackendService) {}

  ngOnInit(): void {
    this.loadCart();
  }

  loadCart(): void {
    const storedCart = localStorage.getItem('cart');
    console.log('Carrito cargado desde almacenamiento:', storedCart);
    if (storedCart) {
      this.cart = JSON.parse(storedCart);
    }
  }

  saveCart(): void {
    localStorage.setItem('cart', JSON.stringify(this.cart));
  }

  addItem(item: CartItem): void {
    const existingItem = this.cart.find(cartItem => cartItem.id === item.id);
    if (existingItem) {
      existingItem.quantity += item.quantity;
    } else {
      this.cart.push(item);
    }
    this.saveCart();
  }

  removeItem(id: string): void {
    this.cart = this.cart.filter(item => item.id !== id);
    this.saveCart();
  }

  updateQuantity(id: string, quantity: number): void {
    const item = this.cart.find(cartItem => cartItem.id === id);
    if (item && quantity > 0) {
      item.quantity = quantity;
      this.saveCart();
    }
  }

  getTotal(): number {
    return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  clearCart(): void {
    this.cart = [];
    this.saveCart();
  }

  buyCart(): void {
    if (this.cart.length > 0) {
      this.llamarBackend();
      // // Asumiendo un endpoint de backend para procesar la compra, similar al del home
      // this.http.post('/api/purchase', { items: this.cart }).subscribe({
      //   next: (response) => {
      //     console.log('Compra exitosa', response);
      //     this.clearCart(); // Vaciar carrito después de compra
      //     alert('Compra realizada con éxito');
      //   },
      //   error: (error) => {
      //     console.error('Error en la compra', error);
      //     alert('Error al procesar la compra');
      //   }
      // });
    }
  }

  llamarBackend(): void {
    this.backendService.consumirBackend().subscribe(response => {
      this.responseBackend = response;
    });
  }

  mostrarResponseBackend(): string {
    return JSON.stringify(this.responseBackend);
  }
}