import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InfoFuncionario } from './info-funcionario';

describe('InfoFuncionario', () => {
  let component: InfoFuncionario;
  let fixture: ComponentFixture<InfoFuncionario>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InfoFuncionario]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InfoFuncionario);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
