import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators'; 

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private apiUrl = 'http://localhost:5000/api/cart'; 

  constructor(private http: HttpClient) {}

  addToCart(cartData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/`, cartData); 
  }

  getCart(userId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/${userId}`); 
  }

  updateCart(cartData: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/update`, cartData); 
  }


  clearCart(userId: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${userId}`); 
  }

  placeOrder(orderData: any): Observable<any> {
    return this.http.post('http://localhost:5000/api/orders/place', orderData).pipe(
      tap(() => {
        console.log(" Order placed! Clearing cart...");
        localStorage.removeItem('cartItems');
        this.clearCart(orderData.userId).subscribe(() => {
          console.log("🛒 Cart successfully cleared from backend!");
        });
      })
    );
  }
}
