import { Routes } from '@angular/router';
import { ProductComponent } from './components/product/product.component';
import { LoginComponent } from './components/login/login.component';

export const routes: Routes = [
    {
     path: '',
     redirectTo: 'products',
     pathMatch: 'full'
    },
    
    {
        path: 'products',
        component: ProductComponent
    },
    {
        path: 'login',
        component: LoginComponent
    },
    {
        path: '**',
       redirectTo:'products'
    },
];
