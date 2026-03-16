const {cadastrarUsuarios, totalUsuarios} = require("../services/usuarioService")
const{limparBanco} = require("../database/database")

beforeEach(() =>{
    limparBanco()
})

describe("testando usuarioService", () =>{
    test("deve adicionar um usuario", () =>{
        cadastrarUsuarios("cadu")

        expect(totalUsuarios()).toBe(1)
    })

    test("nao deve cadastrar usuario sem nome", () =>{
        const resultado = cadastrarUsuarios()

        expect(resultado).toBe(false)
    })
})