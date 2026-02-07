const { ListaDuplamenteEncadeada } = require('./lista')

const lista = new ListaDuplamenteEncadeada()

console.log('--- Adicionar elementos ---')
lista.adicionarNoInicio(6)
lista.adicionarNoFinal(11)
lista.adicionarNoFinal(23)
lista.adicionarNaPosicao(15, 1) 

console.log('Exibir início -> fim:')
lista.exibirInicioFim()

console.log('Exibir fim -> início:')
lista.exibirFimInicio()

console.log('Quantidade:', lista.quantidade())
console.log('Buscar 11:', lista.buscar(11))
console.log('Buscar 99 (não existe):', lista.buscar(99))
console.log('Está vazia?:', lista.estaVazia())

console.log('\n--- Remoções ---')
console.log('Remover início (valor):', lista.removerNoInicio())
console.log('Remover fim (valor):', lista.removerNoFinal())

lista.adicionarNoFinal(99)
lista.adicionarNoFinal(100)
console.log('Antes de remover posição 1:')
lista.exibirInicioFim()
console.log('Remover posição 1 (valor):', lista.removerNaPosicao(1))
console.log('Depois de remover posição 1:')
lista.exibirInicioFim()

console.log('Remover posição inválida (expect null):', lista.removerNaPosicao(999))

console.log('\nResultado final:')
lista.exibirInicioFim()
console.log('Quantidade final:', lista.quantidade())

console.log('\nTeste de exibir em lista vazia:')
const vazia = new ListaDuplamenteEncadeada()
console.log('Está vazia?:', vazia.estaVazia())
console.log('Remover início (null):', vazia.removerNoInicio())
console.log('Remover fim (null):', vazia.removerNoFinal())
console.log('Remover posição (null):', vazia.removerNaPosicao(0))
