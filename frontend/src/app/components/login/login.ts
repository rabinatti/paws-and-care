import { Component, inject, Input } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { __param } from 'tslib';
import { Funcionario } from '../../interfaces/Funcionario';
import { Cargo, CARGOS_MOCK } from '../../interfaces/Cargo';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  protected authService = inject(Auth);
  private snackbar = inject(MatSnackBar);
  private router = inject(Router);
  protected senhaUsuario = "";
  
  protected senhaVisivel: boolean = false;
  protected senhaErrada: boolean = false;

  cargos: Cargo[] = CARGOS_MOCK.cargosTeste;
  
  @Input() funcionario!: Funcionario;

  fechar() {
    this.authService.cancelarSelecao();
  }

  getNomeCargo(id: number | null) {
    const cargo = this.cargos.find(c => c.idCargo === id);
    return cargo ? cargo.nomeCargo : "Cargo não encontrado";
  }

  alterarMostrarSenha() {
    this.senhaVisivel = !this.senhaVisivel;
  }

  autenticar() {
    const sucesso = this.authService.login(this.senhaUsuario);

    if (sucesso) {
      this.snackbar.open(
        `Autenticado com sucesso`,
        '',
        {
          duration: 3000,
          panelClass: ['snackbar'],
          horizontalPosition: 'center',
          verticalPosition: 'top',
        }
      );
      this.router.navigate(['funcionario', this.funcionario.idPessoa ]);
    }

    this.senhaErrada = true;
  }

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
}
