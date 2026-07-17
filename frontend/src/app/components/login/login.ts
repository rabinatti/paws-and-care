import { Component, inject, Input } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { __param } from 'tslib';
import { Funcionario } from '../../interfaces/Funcionario';
import { LoginModal } from '../../services/login-modal';

@Component({
  selector: 'app-login',
  imports: [RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  /*
  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));

    //this.getFuncionario(this.id);
  }

  funcionarios: Ifuncionario[] = Funcionario_teste.funcionariosTeste;

  id: number = 0

  getNomeFuncionario(id: number) {
    const funcionario = this.funcionarios.find( f => f.idCargoFuncionario === id);

    if (!funcionario?.funcionarioAtivo) {
      return "Funcionário não encontrado";
    }
    return funcionario ? funcionario?.nomePessoa : "Funcionário não encontrado";
  }
  */

  protected modalService = inject(LoginModal);
  
  @Input() funcionario!: Funcionario;

  fechar() {
    this.modalService.fecharFuncionario();
  }
}
