const { adicionarUsuarios, listarusuarios, limparBanco, listarUsuarios} = require("../database/database")

beforeEach(() => {  // beforeEach: testar antes dos testes
    limparBanco()
})

test("deve adicionar um usuarios", () => {

    adicionarUsuarios({ nome: "Lauriene" })

    const usuarios = listarUsuarios()

    expect(usuarios.length).toBe(1)
})

test("Banco deve começar vazio", () => {
    const usuarios = listarUsuarios()

    expect(usuarios.length).toBe(0)
})