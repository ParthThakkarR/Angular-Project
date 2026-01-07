import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FruitvegesComponent } from '../fruitveges/fruitveges.component';
import { BreadsweetsComponent } from '../breadsweets/breadsweets.component';
import { PcategoryComponent } from '../pcategory/pcategory.component';
import { CommonModule, NgStyle } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-category',
  imports: [RouterLink,PcategoryComponent,NgStyle,CommonModule,FormsModule],
  templateUrl: './category.component.html',
  styleUrl: './category.component.css'
})
export class CategoryComponent {

}
