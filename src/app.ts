console.log("hello typescript")
let nome: string 
let number: number 
let estoque: boolean 
let array : string[] = ["categorias do produto", "tamanho",]
let tupla : [string,number] = ["notbook", 2900]
enum status {"Pendente, Processando, Entregue, Cancelado"}
function  Estoque (nome: string,number:number){
console.log(`${nome},${number}`)
}

Estoque("notbook",2900)


interface iuser {   nome: string, 
    idade:number ,
    email: string, 
    id: number

}


let usuario: iuser= { nome: "eduardo", idade:44,email: "teste@teste",id:1}
console.log(usuario)

function exibir(usuario:iuser){
    console.log("o nome do usuario é "+ usuario.nome)
    console.log( "idade do nome é"+ usuario.idade)
}



exibir(usuario)
interface IProduct { nome: string,
    idade:number,
    email: string, 
    price: number
}


let produto: IProduct={price: 2900,nome: "notbook", idade:44, email: "teste@teste"}

console.log(produto)

enum estatuspedido {
    pendente = "ṕendente",
processando = "processando",
entregue = "entregue",
Cancelado = "cancelado"

    }


function formatarInfoProduto2 (nome: string, preço: number): string {
return 'o produto ${nome} custa R$ ${preco.toFixed(2)}';}

function formatarInfoProduto (produto:IProduct){
    console.log ("idade?",produto.idade);
    console.log ("email:", produto.email);
    console.log ( "price",produto.price);
}

formatarInfoProduto (produto)

function getdata<T>(itens:T[]):T[]{
    return itens;
}
let usuarios: iuser[] = [
    { nome: "eduardo", idade:44,email: "teste@teste",id:1},
    { nome: "edu", idade:44,email: "teste@teste",id:2}
]
console.log (getdata<iuser>(usuarios))


function getbyid<T extends {id:number}> (itens:T[],id:number): T | undefined{
    return itens.find(item => item.id === id)
}
console.log(getbyid<iuser>(usuarios,1))
console.log(getbyid<iuser>(usuarios,3))