const Sabores = ["chocolate", "flocos", "creme,", "morango", "coco", "maracujá", "napolitano", "pistache",]
const valores = [    5    ,     6  ,      7    ,     8     ,   9      ,    8    ,  7   ,  8   ]
function mostrarProdutos(){
    informacao = 0
    while(informacao < Sabores.length){
        console.log(Sabores[informacao ] + " - R$ " + valores[informacao ])
        informacao++
    }
} 
console.log("-------------")
mostrarProdutos()

function adicionarSabor(nome, valor){
    Sabores.push(nome)
    valores.push(valor)
}
console.log("-------------")
adicionarSabor("abacaxi", 7)
mostrarProdutos()

function removeSabor(indice){
    Sabores.splice(indice, 1)
    valores.splice(indice, 1)
}
console.log("-------------")
removeSabor(2)
mostrarProdutos()