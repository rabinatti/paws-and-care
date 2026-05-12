import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { __param } from 'tslib';

@Component({
  selector: 'app-login',
  imports: [RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
  }

  id: number = 0
}
