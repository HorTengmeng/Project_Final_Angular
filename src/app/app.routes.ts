import { Routes } from '@angular/router';
import { Cart } from './cart/cart';
import { Home } from './home/home';
import { Contact } from './contact/contact';
import { Menu } from './menu/menu';
import { Productdetails } from './productdetails/productdetails';
import { Checkout } from './checkout/checkout';
export const routes: Routes = [
    {
        path:"",
        component:Home
    },
    {
        path:"contact",
        component:Contact
    },
    {
        path:"cart",
        component:Cart
    },
    {
        path:"Menu",
        component:Menu
    },
    {
        path:"productdetails",
        component:Productdetails
    },
    {
        path:"checkout",
        component:Checkout
    }
   
];
