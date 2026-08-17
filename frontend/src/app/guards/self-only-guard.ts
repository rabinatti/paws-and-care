import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { Auth } from '../services/auth';

export const selfOnlyGuard: CanActivateFn = (route, state) => {
  const authService = inject(Auth);
  const router = inject(Router);

  const idDaRota = Number(route.paramMap.get('id'));
  const funcionarioLogado = authService.funcionarioLogado();

  if (funcionarioLogado?.idPessoa !== idDaRota) {
    router.navigate(['/funcionario', funcionarioLogado?.idPessoa]);
    return false;
  }
  
  return true;
};
