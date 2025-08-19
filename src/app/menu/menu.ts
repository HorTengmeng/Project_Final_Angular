import { Component } from '@angular/core';
import { Productcard } from '../productcard/productcard';
import { RouterLink } from '@angular/router';
import { CartService, } from '../Service/cart-service';
import {Productservice} from '../Service/productservice';
@Component({
  selector: 'app-home',
  imports: [Productcard,RouterLink],
  templateUrl: './Menu.html',
  styleUrl: './Menu.css'
})
export class Menu {
  constructor(public cartService: CartService , public productservice:Productservice){

  }
  addToCart(product:any){
    this.cartService.addToCart(product);
  }
}
