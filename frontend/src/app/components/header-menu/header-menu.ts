import { Component, Input } from '@angular/core';
import { Funcionario } from '../../interfaces/Funcionario';

@Component({
  selector: 'app-header-menu',
  imports: [],
  templateUrl: './header-menu.html',
  styleUrl: './header-menu.scss',
})
export class HeaderMenu {
  @Input() funcionarioLogado!: Funcionario;
}
