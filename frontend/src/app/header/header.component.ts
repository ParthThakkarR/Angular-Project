import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  imports:[RouterLink,CommonModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
  isLoggedIn = false;
  cartCount = 0;

  // Sidebar Categories
  categories = [
    { name: 'Fruits & Vegetables', link: 'fruits', icon: 'fruits' },
    { name: 'Dairy & Eggs', link: 'dairy', icon: 'dairy' },
    { name: 'Meat & Poultry', link: 'meat', icon: 'meat' },
    { name: 'Seafood', link: 'seafood', icon: 'seafood' },
    { name: 'Bakery & Bread', link: 'bakery', icon: 'bakery' },
    { name: 'Canned Goods', link: 'canned', icon: 'canned' },
    { name: 'Frozen Foods', link: 'frozen', icon: 'frozen' },
    { name: 'Pasta & Rice', link: 'pasta', icon: 'pasta' },
    { name: 'Breakfast Foods', link: 'breakfast', icon: 'breakfast' },
    { name: 'Snacks & Chips', link: 'snacks', icon: 'snacks' }
  ];

  constructor(private router: Router) {}

  ngOnInit() {
    this.checkLoginStatus();
    this.updateCartCount();
  }

  checkLoginStatus() {
    this.isLoggedIn = !!localStorage.getItem('userToken');
  }

  updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cartItems') || '[]');
    this.cartCount = cart.length;
  }

  logout() {
    localStorage.clear();
    alert('Logged out successfully!');
    this.router.navigate(['/user/login']).then(() => location.reload());
  }
}
