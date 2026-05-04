import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Login } from './components/login/login';

export const routes: Routes = [
    {
        path: 'home',
        component: Home
        /*
        children: [
            {
                path: 'funcionarioLogin/:id',
                component: Login
            }
        ]
        */
    },
    {
        path: 'funcionarioLogin/:id',
        component: Login
    },
    {path: '', redirectTo: 'home', pathMatch: 'full'}
];
