import { Pessoa } from "./Pessoa"

export interface Funcionario extends Pessoa {
    idCargoFuncionario: number | null // Para testes o cargo poderá ser null, após a criação da API não poderá mais ser null
    dataContratacao: Date | undefined
    senhaFuncionario: string
    funcionarioAtivo: boolean
    funcionarioSalario: number
    dataDesligamento: Date | null
    motivoDesligamento: string | null
    descricaoDesligamento: string | null
}

/*
  As listas a seguir é para cárater de teste enquanto o back-end
  não está pronto ou em desenvolvimento, posteriomente essas listas
  serão retiradas, já que os dados serão armazenados no banco  de 
  dados
*/
export class FUNCIONARIOS_MOCK implements Funcionario {
    idPessoa: number = 0
    nomePessoa: string = ""
    cpf: string = ""
    telefone: string = "" 
    email: string = ""
    idEndereco : number | null = null
    nascimentoPessoa: Date | undefined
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
    
    static funcionariosTeste: Funcionario[] = [
    {
        idPessoa: 1,
        nomePessoa: "Ana Maria Soares do Nascimento Silva",
        cpf: "00011122233",
        telefone: "13981111111",
        email: "anamaria@sample.com",
        idEndereco: 1,
        nascimentoPessoa: new Date(1980, 0, 1),
        generoPessoa: "F",
        ativaPessoa: true,
        fotoPessoa: "assets/img/funcionarios/Fun-01.png",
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
        nomePessoa: "Rafael",
        cpf: "00011122244",
        telefone: "13982111111",
        email: "rafael@sample.com",
        idEndereco: 2,
        nascimentoPessoa: new Date(1980, 7, 25),
        generoPessoa: "M",
        ativaPessoa: true,
        fotoPessoa: "assets/img/funcionarios/fun-2.png",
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
        email: "maria@outrosample.com.br",
        idEndereco: 3,
        nascimentoPessoa: new Date(1987, 11, 8),
        generoPessoa: "F",
        ativaPessoa: true,
        fotoPessoa: "assets/img/funcionarios/fun-03.png",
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
        email: "lisa@sample.com",
        idEndereco: 4,
        nascimentoPessoa: new Date(1994, 9, 10),
        generoPessoa: "F",
        ativaPessoa: true,
        fotoPessoa: "assets/img/funcionarios/fun-04.png",
        idCargoFuncionario: 4,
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
        email: "elisa@sample.com",
        idEndereco: 6,
        nascimentoPessoa: new Date(1986, 5, 7),
        generoPessoa: "O",
        ativaPessoa: true,
        fotoPessoa: "assets/img/funcionarios/fun-4.png",
        idCargoFuncionario: 5,
        dataContratacao: new Date(),
        senhaFuncionario: "123456",
        funcionarioAtivo: false,
        funcionarioSalario: 10000.00,
        dataDesligamento: new Date(),
        motivoDesligamento: "Demisão",
        descricaoDesligamento: "Demissão sem justa causa"
    }]
}