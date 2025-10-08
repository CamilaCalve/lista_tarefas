const localStorageKey = 'to-do-list-gn'

function adicionarAtividade(){
    let input = document.getElementById('novatarefa');

    if (!input.value){ // se nao estiver nada digitado no input 
        alert('Digite algo para inserir em sua lista')
    }//else if ()
    else {

        //  NAO ENTENDI NADA
        let values = JSON.parse(localStorage.getItem(localStorageKe) || "[]") // buscar no armazenamento local (o disco virtual do navegador) o texto (a string JSON) associado à chave 'to-do-list-gn'
        values.push({
            name: input.value
        })
        localStorage.setItem(localStorageKey,JSON.stringify(values))
    }
}

function MostrarValores(){
    let values = JSON.parse(localStorage.getItem(localStorageKe) || "[]")
    let list = document.getElementById('lista')
    list.innerHTML = ''
    // NAO ENTENDI NADA 
    for(let i = 0; i < values.length; i++){
        list.innerHTML = `<li></li>`
    }
}
