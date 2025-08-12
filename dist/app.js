"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
console.log("hello typescript");
let nome;
let number;
let estoque;
let array = ["categorias do produto", "tamanho",];
let tupla = ["notbook", 2900];
var status;
(function (status) {
    status[status["Pendente, Processando, Entregue, Cancelado"] = 0] = "Pendente, Processando, Entregue, Cancelado";
})(status || (status = {}));
function Estoque(nome, number) {
    console.log(`${nome},${number}`);
}
Estoque("notbook", 2900);
let usuario = { nome: "eduardo", idade: 44, email: "teste@teste", id: 1 };
console.log(usuario);
function exibir(usuario) {
    console.log("o nome do usuario é " + usuario.nome);
    console.log("idade do nome é" + usuario.idade);
}
exibir(usuario);
let produto = { price: 2900, nome: "notbook", idade: 44, email: "teste@teste" };
console.log(produto);
var estatuspedido;
(function (estatuspedido) {
    estatuspedido["pendente"] = "\u1E55endente";
    estatuspedido["processando"] = "processando";
    estatuspedido["entregue"] = "entregue";
    estatuspedido["Cancelado"] = "cancelado";
})(estatuspedido || (estatuspedido = {}));
function formatarInfoProduto2(nome, preço) {
    return 'o produto ${nome} custa R$ ${preco.toFixed(2)}';
}
function formatarInfoProduto(produto) {
    console.log("idade?", produto.idade);
    console.log("email:", produto.email);
    console.log("price", produto.price);
}
formatarInfoProduto(produto);
function getdata(itens) {
    return itens;
}
let usuarios = [
    { nome: "eduardo", idade: 44, email: "teste@teste", id: 1 },
    { nome: "edu", idade: 44, email: "teste@teste", id: 2 }
];
console.log(getdata(usuarios));
function getbyid(itens, id) {
    return itens.find(item => item.id === id);
}
console.log(getbyid(usuarios, 1));
console.log(getbyid(usuarios, 3));
//# sourceMappingURL=app.js.map