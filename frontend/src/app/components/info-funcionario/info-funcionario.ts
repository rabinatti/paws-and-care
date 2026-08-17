import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Auth } from '../../services/auth';

import { HeaderMenu } from '../header-menu/header-menu';

@Component({
  selector: 'app-info-funcionario',
  imports: [HeaderMenu],
  templateUrl: './info-funcionario.html',
  styleUrl: './info-funcionario.scss',
})
export class InfoFuncionario implements OnInit {
  private route = inject(ActivatedRoute);
  protected auth = inject(Auth);

  protected opcoesExtras: boolean = false;

  ngOnInit(): void {
    const nivelAcesso: number | null = this.auth.nivelAcesso();

    if (nivelAcesso === 1 || nivelAcesso === 2) {
      this.opcoesExtras = true;
    }
  }

  funcionarioLogado = this.auth.funcionarioLogado;

}
