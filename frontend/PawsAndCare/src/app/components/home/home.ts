import { Component } from '@angular/core';
import { Ifuncionario } from '../../interfaces/Ifuncionario';
import { Icargo } from '../../interfaces/Icargo';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements Ifuncionario, Icargo {

  constructor(private router: Router) {}

  idPessoa: number = 0
  nomePessoa: string = ""
  cpf: string = ""
  telefone: string = "" 
  idEndereco : number | null = null
  nascimentoPessoa: Date |undefined
  generoPessoa: string = ""
  ativaPessoa: boolean = true
  fotoPessoa: string = ""
  idCargoFuncionario: number | null = null
  dataContratacao: Date | undefined
  senhaFuncionario: string = ""
  funcionarioAtivo: boolean = true
  funcionarioSalario: number = 0.00
  dataDesligamento: Date | null = null
  motivoDesligamento: string | null = null
  descricaoDesligamento: string | null = null

  idCargo: number = 0
  nomeCargo: string = ""
  salarioInicialCargo: number = 0
  nivelAcesso: number = 0

  /*
  As listas a seguir é para cárater de teste enquanto o back-end
  não está pronto ou em desenvolvimento, posteriomente essas listas
  serão retiradas, já que esses dados serão armazenados no banco
  de dados
  */

  funcionariosTeste: Ifuncionario[] = [
    {
      idPessoa: 1,
      nomePessoa: "Ana",
      cpf: "00011122233",
      telefone: "13981111111",
      idEndereco: 1,
      nascimentoPessoa: new Date(1980, 0, 1),
      generoPessoa: "F",
      ativaPessoa: true,
      fotoPessoa: "",
      idCargoFuncionario: 1,
      dataContratacao: new Date(),
      senhaFuncionario: "123456",
      funcionarioAtivo: true,
      funcionarioSalario: 15000.00,
      dataDesligamento: null,
      motivoDesligamento: null,
      descricaoDesligamento: null
    },
    {
      idPessoa: 2,
      nomePessoa: "João",
      cpf: "00011122244",
      telefone: "13982111111",
      idEndereco: 2,
      nascimentoPessoa: new Date(1980, 7, 25),
      generoPessoa: "M",
      ativaPessoa: true,
      fotoPessoa: "",
      idCargoFuncionario: 2,
      dataContratacao: new Date(),
      senhaFuncionario: "123456",
      funcionarioAtivo: true,
      funcionarioSalario: 8000.00,
      dataDesligamento: null,
      motivoDesligamento: null,
      descricaoDesligamento: null
    },
    {
      idPessoa: 3,
      nomePessoa: "Maria",
      cpf: "00011122255",
      telefone: "13983111111",
      idEndereco: 3,
      nascimentoPessoa: new Date(1987, 11, 8),
      generoPessoa: "F",
      ativaPessoa: true,
      fotoPessoa: "",
      idCargoFuncionario: 3,
      dataContratacao: new Date(),
      senhaFuncionario: "123456",
      funcionarioAtivo: true,
      funcionarioSalario: 10000.00,
      dataDesligamento: null,
      motivoDesligamento: null,
      descricaoDesligamento: null
    },
    {
      idPessoa: 4,
      nomePessoa: "Lisa",
      cpf: "00011122266",
      telefone: "13986111111",
      idEndereco: 4,
      nascimentoPessoa: new Date(1994, 9, 10),
      generoPessoa: "F",
      ativaPessoa: true,
      fotoPessoa: "",
      idCargoFuncionario: 3,
      dataContratacao: new Date(),
      senhaFuncionario: "123456",
      funcionarioAtivo: true,
      funcionarioSalario: 10000.00,
      dataDesligamento: null,
      motivoDesligamento: null,
      descricaoDesligamento: null
    },
    {
      idPessoa: 5,
      nomePessoa: "Elisa",
      cpf: "00011122277",
      telefone: "13986111111",
      idEndereco: 6,
      nascimentoPessoa: new Date(1986, 5, 7),
      generoPessoa: "O",
      ativaPessoa: true,
      fotoPessoa: "",
      idCargoFuncionario: 6,
      dataContratacao: new Date(),
      senhaFuncionario: "123456",
      funcionarioAtivo: false,
      funcionarioSalario: 10000.00,
      dataDesligamento: new Date(),
      motivoDesligamento: "Demisão",
      descricaoDesligamento: "Demissão sem justa causa"
    }
  ]

  cargosTeste: Icargo[] = [
    {
      idCargo: 1,
      nomeCargo: "Diretor",
      salarioInicialCargo: 15000.00,
      nivelAcesso: 2
    },
    {
      idCargo: 2,
      nomeCargo: "Administrador do sistema",
      salarioInicialCargo: 8000.00,
      nivelAcesso: 1
    },
    {
      idCargo: 3,
      nomeCargo: "Médico veterinário - clínica",
      salarioInicialCargo: 10000.00,
      nivelAcesso: 3
    },
    {
      idCargo: 4,
      nomeCargo: "Enfermeiro chefe",
      salarioInicialCargo: 8000.00,
      nivelAcesso: 3
    },
    {
      idCargo: 5,
      nomeCargo: "Técnico de enfermagem",
      salarioInicialCargo: 6000.00,
      nivelAcesso: 3
    },
    {
      idCargo: 6,
      nomeCargo: "Recepcionista",
      salarioInicialCargo: 2000.00,
      nivelAcesso: 3
    }
  ]

  getNomeCargo(id: number | null) {
    const cargo = this.cargosTeste.find( c => c.idCargo === id)
    return cargo ? cargo.nomeCargo : "Cargo não encontrado"
  }

  goToLogin(id: number | null) {
    this.router.navigate(['funcionarioLogin', id]);
  }
}
