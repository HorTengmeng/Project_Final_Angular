import { Injectable } from '@angular/core';
declare const axios: any;
declare const $:any;
@Injectable({
  providedIn: 'root'
})
export class Productservice {

  constructor() {
    let ng_this = this;
    $.LoadingOverlay("show");
    axios.get('https://fakestoreapi.com/products')
      .then(function (response: any) {
        // handle success
        ng_this.products=response.data;

      })
      .catch(function (error: any) {
        // handle error
        console.log(error);
      })
      .finally(function () {
        // always executed
        $.LoadingOverlay("hide");
      });
  }
  private products: any[] = []

  getProducts() {
    return this.products;
  }
}