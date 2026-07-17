import { Component } from '@angular/core';
import { Funcionario } from '../../interfaces/Funcionario';
import { Cargo } from '../../interfaces/Cargo';
import { Router } from '@angular/router';

import { Funcionario_teste } from '../../interfaces/Funcionario';
import { Cargos_teste } from '../../interfaces/Cargo';
import { LoginModal } from '../../services/login-modal';
import { Login } from "../login/login";
import { NgIf } from "../../../../node_modules/@angular/common/types/_common_module-chunk";

@Component({
  selector: 'app-home',
  imports: [Login],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {

  constructor(
    //private router: Router,
    public modalService: LoginModal
  ) {}

  funcionarios: Funcionario[] = Funcionario_teste.funcionariosTeste
  
  cargos: Cargo[] = Cargos_teste.cargosTeste

  getNomeCargo(id: number | null) {
    const cargo = this.cargos.find( c => c.idCargo === id)
    return cargo ? cargo.nomeCargo : "Cargo não encontrado"
  }

  goToLogin(funcionario: Funcionario) {
    this.modalService.selecionarFuncionario(funcionario);
    //this.router.navigate(['funcionarioLogin', id]);
  }
}
