import { Component, OnInit } from '@angular/core';
import { OrderService } from '../order.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-order',
  imports:[CommonModule],
  templateUrl: './order.component.html',
  styleUrls: ['./order.component.css']
})
export class OrderComponent implements OnInit {
  orders: any[] = [];

  constructor(private orderService: OrderService) {}

  ngOnInit() {
    const userId = localStorage.getItem('userId');
    if (!userId) {
      alert('You must be logged in to view orders.');
      return;
    }
    this.loadOrders(userId);
  }
  
  loadOrders(userId: string) {
    this.orderService.getOrders(userId).subscribe(
      (response) => {
        if (response.orders && response.orders.length > 0) {
          this.orders = response.orders.map((order:any) => ({
            ...order,
            items: order.items.map((item:any) => ({
              _id: item._id,
              name: item.name || "Unnamed Product",
              price: item.price,
              quantity: item.quantity
            })),
            totalPrice: order.totalPrice || 0 
          }));
        } else {
          this.orders = [];
        }
      },
      (error) => {
        console.error('Error fetching orders:', error);
        this.orders = [];
      }
    );
  }
  
  
  
}
