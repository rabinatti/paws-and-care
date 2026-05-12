export interface Icargo {
    idCargo: number,
    nomeCargo: string,
    salarioInicialCargo: number,
    nivelAcesso: number
}

 /*
  As listas a seguir é para cárater de teste enquanto o back-end
  não está pronto ou em desenvolvimento, posteriomente essas listas
  serão retiradas, já que esses dados serão armazenados no banco
  de dados
*/

export class Cargos_teste implements Icargo {
    idCargo: number = 0
    nomeCargo: string = ""
    salarioInicialCargo: number = 0
    nivelAcesso: number = 0

    static cargosTeste: Icargo[] = [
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
}