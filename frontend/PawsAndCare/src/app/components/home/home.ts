import { Component } from '@angular/core';
import { Ifuncionario } from '../../interfaces/Ifuncionario';
import { Icargo } from '../../interfaces/Icargo';
import { Router } from '@angular/router';

import { Funcionario_teste } from '../../interfaces/Ifuncionario';
import { Cargos_teste } from '../../interfaces/Icargo';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {

  constructor(private router: Router) {}

  funcionarios: Ifuncionario[] = Funcionario_teste.funcionariosTeste
  
  cargos: Icargo[] = Cargos_teste.cargosTeste

  getNomeCargo(id: number | null) {
    const cargo = this.cargos.find( c => c.idCargo === id)
    return cargo ? cargo.nomeCargo : "Cargo não encontrado"
  }

  goToLogin(id: number | null) {
    this.router.navigate(['funcionarioLogin', id]);
  }
}
