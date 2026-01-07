import { Component, OnInit } from '@angular/core';
import { CartService } from '../cart.service';
import { OrderService } from '../order.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-cart',
  imports:[CommonModule],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
  cartItems: any[] = [];
  totalPrice = 0;

  constructor(private cartService: CartService, private orderService: OrderService, private router: Router) {}

  ngOnInit() {
    const userId = localStorage.getItem('userId');
    
    if (!userId) {
      alert('You must be logged in to access the cart!');
      this.router.navigate(['/login']);
      return;
    }

    this.loadCart(userId);
  }

  loadCart(userId: string) {
    this.cartService.getCart(userId).subscribe(
      (cart) => {
        console.log('Cart fetched:', cart);
        this.cartItems = cart.items;
        this.totalPrice = this.cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
      },
      (error) => {
        console.error('Error fetching cart:', error);
      }
    );
  } 

  placeOrder() {
    const userId = localStorage.getItem('userId');
  
    if (!userId || this.cartItems.length === 0) {
      alert('Cannot place an empty order.');
      return;
    }
  
    const orderData = {
      userId: userId,
      items: this.cartItems.map(item => ({
        _id: item._id,
        name: item.name,
        price: item.price,
        quantity: item.quantity
      })),
      totalPrice: this.totalPrice
    };
  
    console.log("🔍 Data Sent to Backend (cart.component.ts):", orderData);
  
    this.orderService.placeOrder(orderData).subscribe(
      (response) => {
        console.log(" Order Placed Successfully:", response);
        alert('Order placed successfully!');
        this.cartItems = [];
        this.totalPrice = 0;
        localStorage.removeItem('cartItems');
        this.router.navigate(['/order']);
      },
      (error) => {
        console.error(' Error placing order:', error);
        alert('Failed to place order.');
      }
    );
  }
  
  
  
  
  updateCartItem(productId: string, newQuantity: number) {
    const userId = localStorage.getItem('userId');
    
    if (!userId) return;
  
    const cartItem = this.cartItems.find(item => item._id === productId);
    if (cartItem) {
      cartItem.quantity = newQuantity; 
    }
  
    const cartData = {
      userId: userId,
      items: this.cartItems.map(item => ({
        _id: item._id,
        name: item.name,
        price: item.price,
        quantity: item.quantity
      }))
    };
  
    this.cartService.updateCart(cartData).subscribe(
      () => console.log('Cart updated successfully!'),
      (error) => console.error('Error updating cart:', error)
    );
  }
  
  calculateTotal() {
    this.totalPrice = this.cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  }
  
  increaseCartQuantity(productId: string) {
    const cartItem = this.cartItems.find(item => item._id === productId);
    if (cartItem) {
      cartItem.quantity++;
      this.updateCartItem(productId, cartItem.quantity);
      this.calculateTotal(); 
    }
  }
  
  decreaseCartQuantity(productId: string) {
    const cartItem = this.cartItems.find(item => item._id === productId);
    if (cartItem && cartItem.quantity > 1) {
      cartItem.quantity--;
      this.updateCartItem(productId, cartItem.quantity);
      this.calculateTotal(); 
    }
  }
  
  
  
  
}
