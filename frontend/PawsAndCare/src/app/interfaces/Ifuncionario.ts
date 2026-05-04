import { Ipessoa } from "./Ipessoa"

export interface Ifuncionario extends Ipessoa {
    idCargoFuncionario: number | null // Para testes o cargo poderá ser null, após a criação da API não poderá mais ser null
    dataContratacao: Date | undefined
    senhaFuncionario: string
    funcionarioAtivo: boolean
    funcionarioSalario: number
    dataDesligamento: Date | null
    motivoDesligamento: string | null
    descricaoDesligamento: string | null
}