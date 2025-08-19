import { Component } from '@angular/core';
import { Slider } from '../slider/slider';
import { Productcard } from '../productcard/productcard';
import { CartService, } from '../Service/cart-service';
import {Productservice} from '../Service/productservice';
@Component({
  selector: 'app-home',
  imports: [Slider,Productcard],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  constructor(public cartService: CartService , public productservice:Productservice){

  }

 
  addToCart(product:any){
    this.cartService.addToCart(product);
  }
}
