import { Injectable } from '@angular/core';
declare const Swal: any
@Injectable({
  providedIn: 'root'
})
export class CartService {

  constructor() {
    let cart = localStorage.getItem('cart_item') ?? '[]';
    this.cart_item = JSON.parse(cart);
  }

  private cart_item: any[] = [];

  addToCart(product: any) {
    let dpl_index: number = this.cart_item.findIndex(x => x.id == product.id)
    if (dpl_index > -1) {
      this.cart_item[dpl_index].qty++;
    } else {
      product.qty = 1;
      product.is_selected = false;
      this.cart_item.push(product);
    }
    localStorage.setItem('cart_item', JSON.stringify(this.cart_item));
  }
  getCartItem() {
    return this.cart_item;
  }

  increaseQty(item: any) {
    let index = this.cart_item.findIndex(x => x.id == item.id)
    this.cart_item[index].qty++;
    localStorage.setItem('cart_item', JSON.stringify(this.cart_item));
  }
  decreaseQty(item: any) {
    if (item.qty > 1) {
      let index = this.cart_item.findIndex(x => x.id == item.id)
      this.cart_item[index].qty--;
      localStorage.setItem('cart_item', JSON.stringify(this.cart_item));
    }
  }
  removeCartItem(item: any) {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, Remove it!"
    }).then((result: any) => {
      if (result.isConfirmed) {
        let index = this.cart_item.findIndex(x => x.id == item.id);
        this.cart_item.splice(index, 1);
        localStorage.setItem('cart_item', JSON.stringify(this.cart_item));
      }
    });
  }

  getCartTotal() {

    let total: number = 0;
    this.cart_item.forEach(x => {
      if(x.is_selected){
        total += x.price * x.qty;
      }
    });
    return total;
  }
  selectCartItem(item: any) {
    
      let index = this.cart_item.findIndex(x => x.id == item.id)
      this.cart_item[index].is_selected = !this.cart_item[index].is_selected;
      localStorage.setItem('cart_item', JSON.stringify(this.cart_item));
  }
}
