import { Routes } from '@angular/router';
import { DescriptionComponent } from './description/description.component';
import { BestsellingproductsComponent } from './bestsellingproducts/bestsellingproducts.component';
import { FeaturedproductsComponent } from './featuredproducts/featuredproducts.component';
import { PopularproductsComponent } from './popularproducts/popularproducts.component';
import { FooterComponent } from './footer/footer.component';
import { signal } from '@angular/core';
import { producerNotifyConsumers } from '@angular/core/primitives/signals';
import { FruitvegesComponent } from './fruitveges/fruitveges.component';
import { BreadsweetsComponent } from './breadsweets/breadsweets.component';
import { PcategoryComponent } from './pcategory/pcategory.component';
import { CartComponent } from './cart/cart.component';
import { LoginComponent } from './login/login.component'
import { OrderComponent } from './order/order.component';
import { ProductComponent } from './product/product.component';

export const routes: Routes = [
    {path:'',component:DescriptionComponent},
    {path:'bestsellingproducts',component:BestsellingproductsComponent},
    {path:'featuredproducts',component:FeaturedproductsComponent},
    {path:'popularproducts',component:PopularproductsComponent},
    {path:'category/:categoryName',component:PcategoryComponent},
    {path:'user/login',component:LoginComponent},
    {path:'cart',component:CartComponent},
    {path:'order', component: OrderComponent },
    {path:'products',component:ProductComponent}

];

