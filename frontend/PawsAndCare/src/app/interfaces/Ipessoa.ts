export interface Ipessoa {
    idPessoa: number
    nomePessoa: string
    cpf: string
    telefone: string
    idEndereco : number | null
    nascimentoPessoa: Date | undefined
    generoPessoa: string
    ativaPessoa: boolean
    fotoPessoa: string
}