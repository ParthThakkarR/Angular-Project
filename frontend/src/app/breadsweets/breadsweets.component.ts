import { Component } from '@angular/core';
import { ProductsService } from '../products.service';
import { CommonModule, NgFor } from '@angular/common';

@Component({
  selector: 'app-breadsweets',
  imports: [NgFor,CommonModule],
  templateUrl: './breadsweets.component.html',
  styleUrl: './breadsweets.component.css'
})
export class BreadsweetsComponent {
data:any[]=[]
  constructor(private _api:ProductsService){
  }
}
