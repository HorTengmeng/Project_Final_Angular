import { Component, OnInit, computed, signal } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CartService } from '../Service/cart-service';
declare const Swal:any;  

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, CurrencyPipe],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css'
})
export class Checkout implements OnInit {
  private _items = signal<any[]>([]);
  private _total = signal<number>(0);

  cartItems = computed(() => this._items());
  cartTotal = computed(() => this._total());

  checkoutForm: any;

  constructor(private cartService: CartService, private fb: FormBuilder) {
    this.checkoutForm = this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.minLength(6)]],
      address: ['', Validators.required],
      city: ['', Validators.required],
      payment: ['COD', Validators.required],
      cardNumber: [''],
      cardExp: [''],
      cardCvc: [''],
    });
  }

  ngOnInit(): void {
    this._items.set(this.cartService.getCartItem?.() ?? []);
    this._total.set(this.cartService.getCartTotal?.() ?? 0);
  }

  placeOrder(): void {
    if (this.checkoutForm.invalid || this.cartItems().length === 0) return;

    const payload = {
      customer: {
        fullName: this.checkoutForm.value.fullName,
        email: this.checkoutForm.value.email,
        phone: this.checkoutForm.value.phone,
      },
      shipping: {
        address: this.checkoutForm.value.address,
        city: this.checkoutForm.value.city,
      },
      payment: { method: this.checkoutForm.value.payment },
      items: this.cartItems(),
      total: this.cartTotal(),
    };

    console.log('ORDER', payload);
    Swal.fire({
      title: 'Order Placed!',
      text: 'Thanks! Your order has been placed successfully.',
      icon: 'success',
      confirmButtonText: 'OK',
      confirmButtonColor: '#000', 
    });
  }
}
