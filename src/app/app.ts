import { Component } from '@angular/core';
import { RouterOutlet,RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CartService } from './Service/cart-service';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    CommonModule,
    RouterLink,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {
  protected title: string = 'SV11.12';
    constructor(public cartservice: CartService ){
      
    }
  
}
