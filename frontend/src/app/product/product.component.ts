import { Component, OnInit } from '@angular/core';
import { ProductsService } from '../products.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product',
  imports:[CommonModule],
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css']
})
export class ProductComponent implements OnInit {
  products: any[] = []; // ✅ Store products

  constructor(private productService: ProductsService) {}

  ngOnInit() {
    this.fetchAllProducts();
  }

  fetchAllProducts() {
    this.productService.getAllProducts().subscribe(
      (data: any) => {
        this.products = data.map((product: any) => ({
          ...product,
          image: product.image || 'https://via.placeholder.com/150' // ✅ Use first image from DB or a placeholder
        }));
      },
      (error: any) => {
        console.error("Error fetching products:", error);
      }
    );
  }
  
  
}
