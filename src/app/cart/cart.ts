import { Component } from '@angular/core';
import { CartService } from '../Service/cart-service';
import { CurrencyPipe,JsonPipe} from '@angular/common';
import { RouterOutlet,RouterLink } from '@angular/router';
@Component({
  selector: 'app-cart',
  imports: [CurrencyPipe,RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart {
  constructor(public cartService:CartService){

  }
}
