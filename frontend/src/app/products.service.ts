import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {


  apiurl='http://localhost:5000/api/products'
  constructor(private _http:HttpClient,private _router:ActivatedRoute) { }
  
  getByCategory(categoryName: string) {
    return this._http.get(`http://localhost:5000/api/products/category/${categoryName}`);
  }
  getAllProducts(): Observable<any> {
    return this._http.get<any>('http://localhost:5000/api/products');
  }
  
}
