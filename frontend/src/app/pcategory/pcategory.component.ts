import { Component, OnInit, ChangeDetectorRef } from '@angular/core'; // ✅ Added ChangeDetectorRef
import { ActivatedRoute } from '@angular/router';
import { ProductsService } from '../products.service';
import { CartService } from '../cart.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pcategory',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './pcategory.component.html',
  styleUrls: ['./pcategory.component.css'],
})
export class PcategoryComponent implements OnInit {
  categoryName: string = '';
  products: any[] = [];
  quantities: { [key: string]: number } = {}; // Ensure this is always initialized

  constructor(
    private route: ActivatedRoute,
    private productService: ProductsService,
    private cartService: CartService,
    private cdr: ChangeDetectorRef // ✅ Added ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.route.params.subscribe((params) => {
      this.categoryName = params['categoryName'];
      if (this.categoryName) {
        this.fetchProducts();
      }
    });
  }

  fetchProducts() {
    this.productService.getByCategory(this.categoryName).subscribe(
      (response: any) => {
        if (response && Array.isArray(response)) {
          this.products = response;
          this.initializeQuantities();
        } else {
          console.error('Invalid product response:', response);
          this.products = []; 
        }
        this.cdr.detectChanges(); 
      },
      (error: any) => {
        console.error('Error fetching products:', error);
        this.products = [];
        this.cdr.detectChanges(); 
      }
    );
  }

  initializeQuantities() {
    this.products.forEach((product) => {
      if (product && product._id) {
        this.quantities[product._id] = 1;
      }
    });
  }

  increaseQuantity(productId: string) {
    if (this.quantities[productId] !== undefined) {
      this.quantities[productId]++; 
    }
  }
  
  decreaseQuantity(productId: string) {
    if (this.quantities[productId] > 1) {
      this.quantities[productId]--; 
    }
  }
  
  addToCart(product: any) {
    const userId = localStorage.getItem('userId');
  
    if (!userId) {
      alert('User not logged in. Please log in first.');
      return;
    }
  
    const quantity = this.quantities[product._id] || 1; 
  
    const cartData = {
      userId: userId,
      items: [{ _id: product._id, name: product.name, price: product.price, quantity: quantity }]
    };
  
    this.cartService.addToCart(cartData).subscribe(
      () => {
        alert(`${product.name} (${quantity}x) added to cart!`);
      },
      (error) => {
        console.error('Error adding to cart:', error);
        alert('Failed to add product to cart.');
      }
    );
  }
  
}
