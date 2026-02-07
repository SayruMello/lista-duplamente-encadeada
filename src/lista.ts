class Elemento {
    public valor: number
    public proximo: Elemento | null
    public anterior: Elemento | null

    constructor(val: number) {
        this.valor = val
        this.proximo = null
        this.anterior = null
    }
}

class ListaDuplamenteEncadeada {
    private inicio: Elemento | null
    private fim: Elemento | null
    private tamanho: number

    constructor() {
        this.inicio = null
        this.fim = null
        this.tamanho = 0
    }

    adicionarNoInicio(val: number): void {
        let novo = new Elemento(val)

        if (this.inicio == null) {
            this.inicio = novo
            this.fim = novo
        } else {
            novo.proximo = this.inicio
            this.inicio.anterior = novo
            this.inicio = novo
        }

        this.tamanho++
    }

    adicionarNoFinal(val: number): void {
        let novo = new Elemento(val)

        if (this.fim == null) {
            this.inicio = novo
            this.fim = novo
        } else {
            novo.anterior = this.fim
            this.fim.proximo = novo
            this.fim = novo
        }

        this.tamanho++
    }

    adicionarNaPosicao(val: number, posicao: number): boolean {
        if (posicao < 0 || posicao > this.tamanho) {
            return false
        }

        if (posicao == 0) {
            this.adicionarNoInicio(val)
            return true
        }

        if (posicao == this.tamanho) {
            this.adicionarNoFinal(val)
            return true
        }

        let novo = new Elemento(val)
        let atual = this.inicio

        for (let i = 0; i < posicao; i++) {
            atual = atual!.proximo
        }

        novo.anterior = atual!.anterior
        novo.proximo = atual
        atual!.anterior!.proximo = novo
        atual!.anterior = novo

        this.tamanho++
        return true
    }

    removerNoInicio(): number | null {
        if (this.inicio == null) {
            return null
        }

        let valor = this.inicio.valor

        if (this.inicio == this.fim) {
            this.inicio = null
            this.fim = null
        } else {
            this.inicio = this.inicio.proximo
            this.inicio!.anterior = null
        }

        this.tamanho--
        return valor
    }

    removerNoFinal(): number | null {
        if (this.fim == null) {
            return null
        }

        let valor = this.fim.valor

        if (this.inicio == this.fim) {
            this.inicio = null
            this.fim = null
        } else {
            this.fim = this.fim.anterior
            this.fim!.proximo = null
        }

        this.tamanho--
        return valor
    }

    removerNaPosicao(posicao: number): number | null {
        if (this.inicio == null || posicao < 0 || posicao >= this.tamanho) {
            return null
        }

        if (posicao == 0) {
            return this.removerNoInicio()
        }

        if (posicao == this.tamanho - 1) {
            return this.removerNoFinal()
        }

        let atual: Elemento | null = this.inicio

        for (let i = 0; i < posicao; i++) {
            atual = atual!.proximo
        }

        let valor = atual!.valor
        atual!.anterior!.proximo = atual!.proximo
        atual!.proximo!.anterior = atual!.anterior

        this.tamanho--
        return valor
    }

    buscar(val: number): boolean {
        let aux = this.inicio

        while (aux != null) {
            if (aux.valor === val) {
                return true
            }
            aux = aux.proximo
        }

        return false
    }

    estaVazia(): boolean {
        return this.tamanho == 0
    }

    quantidade(): number {
        return this.tamanho
    }

    exibirInicioFim(): void {
        let aux = this.inicio
        while (aux != null) {
            console.log(aux.valor)
            aux = aux.proximo
        }
    }

    exibirFimInicio(): void {
        let aux = this.fim
        while (aux != null) {
            console.log(aux.valor)
            aux = aux.anterior
        }
    }
}
// CommonJS export for compatibility with the project's TS configuration
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
module.exports = { Elemento, ListaDuplamenteEncadeada }