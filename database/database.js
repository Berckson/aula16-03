let usuarios = []

function adicionarUsuarios(usuario) {
    usuarios.push(usuario)

}

function listarUsuarios() {
    return usuarios
    
}

function limparBanco() {
    usuarios = []
}

module.exports = {
    adicionarUsuarios,
    listarUsuarios,
    limparBanco

}