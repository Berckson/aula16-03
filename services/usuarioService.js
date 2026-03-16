const { adicionarUsuarios, listarusuarios, listarUsuarios} = require('../database/database')

function cadastrarUsuarios(nome) {
    if (!nome) {
        return false
    }
    const usuario = { nome }

    adicionarUsuarios(usuario)

    return true 
}

function totalUsuarios() {

    return listarUsuarios().length
}


module.exports = {
    cadastrarUsuarios,
    totalUsuarios
}