import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { InfoFuncionario } from './components/info-funcionario/info-funcionario';
import { authGuard } from './guards/auth-guard';
import { selfOnlyGuard } from './guards/self-only-guard';
import { guestOnlyGuard } from './guards/guest-only-guard';

export const routes: Routes = [
    {
        path: 'home',
        component: Home,
        canActivate: [guestOnlyGuard]
    },
    {
        path: '', 
        redirectTo: 'home', 
        pathMatch: 'full'
    },
    {
        path: 'funcionario/:id',
        component: InfoFuncionario,
        canActivate: [authGuard, selfOnlyGuard]
    }
];
