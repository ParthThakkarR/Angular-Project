import { Component, inject } from '@angular/core';
import { ProductsService } from '../products.service';

import { CommonModule, NgFor } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
@Component({
  selector: 'app-fruitveges',
  imports: [NgFor,CommonModule],
  templateUrl: './fruitveges.component.html',
  styleUrl: './fruitveges.component.css'
})
export class FruitvegesComponent {

data:any[]=[]
  categoryName=''
  constructor(private _api:ProductsService,private _route:ActivatedRoute){
  }
  ngOnInit() {
    //this.myId = this.route.snapshot.params['myId'];
    this._route.params.subscribe(params => {
    this.categoryName = params['categoryName'];
    console.log(this.categoryName);
    
    });
}
}
