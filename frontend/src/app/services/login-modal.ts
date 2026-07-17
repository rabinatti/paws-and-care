import { Injectable , signal} from '@angular/core';
import { Funcionario } from '../interfaces/Funcionario';

@Injectable({
  providedIn: 'root',
})
export class LoginModal {
  funcionarioSelecionado = signal<Funcionario | null>(null);

  selecionarFuncionario(funcionario: Funcionario) {
    this.funcionarioSelecionado.set(funcionario);
  }

  fecharFuncionario() {
    this.funcionarioSelecionado.set(null);
  }
}
