import { Component, EventEmitter, Input,Output } from '@angular/core';
import { CommonModule,CurrencyPipe,} from '@angular/common';
import { TokhrPipe } from '../custom-pipe/tokhr-pipe';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-productcard', 
  standalone: true, 
  imports: [CommonModule,CurrencyPipe,TokhrPipe,RouterLink],
  templateUrl: './productcard.html',
  styleUrls: ['./productcard.css']
})
export class Productcard {
  @Input() product: any; 
  @Output() onAddToCart:any = new EventEmitter<any>();

  addToCart(product: any){
    this.onAddToCart.emit(product);
  }
}