import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'tokhr'
})
export class TokhrPipe implements PipeTransform {

  transform(price:number, rate:number ,type:string): unknown {
    if(type ==='up'){
      let rate = price * 4100;
      let roundedrate = Math.ceil(rate/100)*100;
      let local_rate = roundedrate.toLocaleString()+"៛";
      return local_rate;
    }
    else
      {
      let rate = price * 4100;
      let roundedrate = Math.floor(rate/1000)*1000;
      let local_rate = roundedrate.toLocaleString()+"៛";
      return local_rate;
    }
  }
}