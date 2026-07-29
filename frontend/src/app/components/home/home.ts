import { Component } from '@angular/core';
import { Funcionario } from '../../interfaces/Funcionario';
import { Cargo } from '../../interfaces/Cargo';
import { Router } from '@angular/router';

import { FUNCIONARIOS_MOCK } from '../../interfaces/Funcionario';
import { CARGOS_MOCK } from '../../interfaces/Cargo';
import { Login } from "../login/login";
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-home',
  imports: [Login],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {

  constructor(
    //private router: Router,
    public authService: Auth
  ) {}

  funcionarios: Funcionario[] = FUNCIONARIOS_MOCK.funcionariosTeste
  
  cargos: Cargo[] = CARGOS_MOCK.cargosTeste

  getNomeCargo(id: number | null) {
    const cargo = this.cargos.find( c => c.idCargo === id)
    return cargo ? cargo.nomeCargo : "Cargo não encontrado"
  }

  goToLogin(funcionario: Funcionario) {
    this.authService.selecionarFuncionario(funcionario);
    //this.router.navigate(['funcionarioLogin', id]);
  }
}
