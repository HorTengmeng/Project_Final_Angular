import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { CartService } from '../Service/cart-service';
declare const axios : any;
declare const $:any;

@Component({
  selector: 'app-productdetails',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './productdetails.html',
  styleUrl: './productdetails.css'
})
export class Productdetails implements OnInit {
  constructor(private route: ActivatedRoute, private cartService: CartService){}
    product : any= {};
    ngOnInit(): void{
      const product_id = this.route.snapshot.queryParamMap.get('product_id')
      let ng_this = this;
    $.LoadingOverlay("show");
    axios.get(`https://fakestoreapi.com/products/${product_id}`)
      .then(function (response: any) {
        ng_this.product=response.data;
         console.log(ng_this.product)
      })
      .catch(function (error: any) {
        console.log(error);
      })
      .finally(function () {
        $.LoadingOverlay("hide");
      });
    }

  addToCart(product: any): void {
    this.cartService.addToCart(product);
  }
}