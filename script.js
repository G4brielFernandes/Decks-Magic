const formulario = document.querySelector("#formulario")
const nome = document.querySelector("#nome")
const resultado = document.querySelector("#resultado")
const lista_filme = JSON.parse(localStorage.getItem('dados')) || []
let id = 0
if (lista_filme.length !== 0){
    id = lista_filme[lista_filme.length - 1].id + 1
}
formulario.addEventListener("submit", (e)=>{
    e.preventDefault()
    if (nome.value != ''){
        const obj = {
            id: id,
            nome: nome.value,
        }
        id++
        lista_filme.push(obj)
        criar_card(lista_filme)
        localStorage.setItem("dados", JSON.stringify(lista_filme))
    }
    formulario.reset()
    nome.focus()

})

function criar_card(lista){
    resultado.innerHTML = ''
    
    lista.forEach(e => {
        const caixa = document.createElement('div')
        caixa.className = 'card'
        const filme = document.createElement('h2')
        filme.innerHTML = `Carta Encontrada: ${e.nome}` 
        const bt = document.createElement('button')
        bt.className = 'btn-deletar'
        bt.textContent = 'Deletar'
        bt.addEventListener('click', ()=>{
            resultado.removeChild(caixa)
            remover(lista_filme,e)
        })
        caixa.append(filme, bt)
        resultado.append(caixa)
        })
}

function montar_tela(){
    criar_card(lista_filme)
}


function remover(lista,obj){
    lista.forEach(ele => {
        if (ele.id === obj.id){
            const poc = lista.indexOf(ele)
            lista_filme.splice(poc, 1)
            localStorage.setItem("dados", JSON.stringify(lista_filme))
        }        
    })
}

montar_tela()