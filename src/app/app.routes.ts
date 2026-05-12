import { Routes } from '@angular/router';
import path from 'path';
import { Home } from './components/home/home';
import { MeuPortifolio } from './components/meu-portifolio/meu-portifolio';

export const routes: Routes = [
    {
        path:"",
        component:Home
    },
    {
        path:"home",
        component:Home
    },
     {
        path:"meu-portifolio",
        component:MeuPortifolio
    }
];
