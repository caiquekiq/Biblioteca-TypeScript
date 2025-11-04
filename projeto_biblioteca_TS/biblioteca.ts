class Biblioteca {
    public livros: Livro[];
    public usuarios: Usuario[];
    public bibliotecario: Bibliotecario;
    public emprestimos: Emprestimo[];

    constructor(bibliotecario: Bibliotecario) {
        this.livros = [];
        this.usuarios = [];
        this.bibliotecario = bibliotecario;
        this.emprestimos = [];
    }

    adicionarLivro(livro: Livro): any {
        this.livros.push(livro)
        console.log(`Livro: "${livro.titulo}" adicionado ao acervo.`) 
    }

    cadastrarUsuario(usuario: Usuario): any {
        this.usuarios.push(usuario)
        console.log(`Usuário: "${usuario.nome}" cadastrado.`)
    }

    solicitarEmprestimo(usuario: Usuario, livro: Livro): any {
        console.log("Aguardando Aprovação...")
        if (!livro.disponivel) {
            console.log(`O livro "${livro.titulo}" não está disponível.`)
            return
        }

        const pedidoEmprestimo = usuario.solicitarEmprestimo()

        if (pedidoEmprestimo && this.bibliotecario.autorizarEmprestimo()) {
            livro.disponivel = false
            const novoEmprestimo = new Emprestimo(usuario, livro, true)
            this.emprestimos.push(novoEmprestimo)
            console.log(`O livro "${livro.titulo}" foi emprestado para ${usuario.nome}.`)
        } else {
            console.log(`Empréstimo não autorizado.`)
        }
    }

    registrarDevolucao(usuario: Usuario, livro: Livro): any {
        console.log("Aguardando Devolução...")
        const emprestimo = this.emprestimos.find(e => 
        e.usuario === usuario && e.livro === livro && e.ativo)

        if (!emprestimo) {
            console.log(`Nenhum empréstimo ativo encontrado para ${usuario.nome} com o livro "${livro.titulo}".`)
            return
        }

        if (usuario.solicitarDevolucao() && this.bibliotecario.autorizarDevolucao()) {
            livro.disponivel = true
            emprestimo.ativo = false
            console.log(`"${livro.titulo}" foi devolvido por ${usuario.nome}.`)
        } else {
            console.log(`Nenhum empréstimo ativo encontrado para ${usuario.nome} com o livro "${livro.titulo}".`)
        }
    }
}

class Emprestimo {
    public usuario: Usuario;
    public livro: Livro;
    public ativo: boolean;

    constructor(usuario: Usuario, livro: Livro, ativo: boolean) {
        this.usuario = usuario;
        this.livro = livro;
        this.ativo = ativo;
    }
}

class Livro {
    public titulo: string;
    public autor: string;
    public ano: number;
    public disponivel: boolean;

    constructor(titulo: string, autor: string, ano: number, disponivel = true) {
        this.titulo = titulo;
        this.autor = autor;
        this.ano = ano;
        this.disponivel = disponivel;
    }
}

interface Solicitar {
    solicitarEmprestimo(): boolean
    solicitarDevolucao(): boolean
}

interface Autorizar {
    autorizarEmprestimo(): boolean
    autorizarDevolucao(): boolean
}

class Usuario implements Solicitar {
    public nome: string;
    public id: number;

    constructor(nome: string, id: number) {
        this.nome = nome;
        this.id = id;
    }

    solicitarEmprestimo(): boolean {
        console.log(`${this.nome} está solicitando um empréstimo.`)
        return true
    }

    solicitarDevolucao(): boolean {
        console.log(`${this.nome} está solicitando uma devolução.`)
        return true
    }
}

class Bibliotecario implements Autorizar {
    public nome: string;
    public id: number;

    constructor(nome: string, id: number) {
        this.nome = nome;
        this.id = id;
    }

    autorizarEmprestimo(): boolean {
        console.log(`${this.nome} autorizou o empréstimo.`)
        return true
    }

    autorizarDevolucao(): boolean {
        console.log(`${this.nome} autorizou a devolução.`)
        return true
    }
}

let bibliotecario1 = new Bibliotecario("Erika", 233)
let biblioteca = new Biblioteca(bibliotecario1)

let livro1 = new Livro("Drácula", "Bram Stoker", 2012)
let livro2 = new Livro("1984", "George Orwell", 2000)
let livro3 = new Livro("As Veias Abertas da América Latina", "Eduardo Galeano", 2021)

biblioteca.adicionarLivro(livro1)
biblioteca.adicionarLivro(livro2)
biblioteca.adicionarLivro(livro3)

let user1 = new Usuario("Caique", 100)
let user2 = new Usuario("Mabel", 200)

biblioteca.cadastrarUsuario(user1)
biblioteca.cadastrarUsuario(user2)

biblioteca.solicitarEmprestimo(user1, livro1)
biblioteca.solicitarEmprestimo(user2, livro2)
biblioteca.solicitarEmprestimo(user2, livro1)

biblioteca.registrarDevolucao(user1, livro1)
biblioteca.registrarDevolucao(user1, livro1)
biblioteca.registrarDevolucao(user2, livro2)