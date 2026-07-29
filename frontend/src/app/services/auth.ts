import { Injectable, signal, computed } from '@angular/core';
import { Funcionario, FUNCIONARIOS_MOCK } from '../interfaces/Funcionario';
import { Cargo, CARGOS_MOCK } from '../interfaces/Cargo';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private readonly cargos: Cargo[] = CARGOS_MOCK.cargosTeste;
  
  private readonly SESSAO_KEY = "paws_care_sessao";
  
  private _funcionarioSelecionado = signal<Funcionario | null>(null);
  funcionarioSelecionado = this._funcionarioSelecionado.asReadonly();

  private _funcionarioLogado = signal<Funcionario | null>(this.carregarSessaoSalva());
  funcionarioLogado = this._funcionarioLogado.asReadonly();

  estaAutenticado = computed(() => this._funcionarioLogado() !== null);

  cargoLogado = computed<Cargo | null>(() => {
    const func = this._funcionarioLogado();
    if (!func) return null;
    return this.cargos.find(c => c.idCargo === func.idCargoFuncionario) ?? null;
  });

  nivelAcesso = computed<number | null>(() => this.cargoLogado()?.nivelAcesso ?? null);

  selecionarFuncionario(funcionario: Funcionario): void {
    this._funcionarioSelecionado.set(funcionario);
  }

  cancelarSelecao(): void {
    this._funcionarioSelecionado.set(null);
  }

  login(senhaDigitada: string): boolean {
    const funcionario = this._funcionarioSelecionado();
    if (!funcionario) return false;
    
    const senhaCorreta = funcionario.senhaFuncionario === senhaDigitada;

    if (senhaCorreta) {
      this._funcionarioLogado.set(funcionario);
      this._funcionarioSelecionado.set(null);
      localStorage.setItem(this.SESSAO_KEY, JSON.stringify(funcionario));
      return true;
    }

    return false;
  }

  logout(): void {
    this._funcionarioLogado.set(null);
    localStorage.removeItem(this.SESSAO_KEY);
  }
  
  private carregarSessaoSalva(): Funcionario | null {
    const salvo = localStorage.getItem(this.SESSAO_KEY);
    return salvo ? JSON.parse(salvo) : null;
  }

}
