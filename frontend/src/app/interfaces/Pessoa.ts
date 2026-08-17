export interface Pessoa {
    idPessoa: number
    nomePessoa: string
    cpf: string
    telefone: string
    email: string
    idEndereco : number | null
    nascimentoPessoa: Date | undefined
    generoPessoa: string
    ativaPessoa: boolean
    fotoPessoa: string
}