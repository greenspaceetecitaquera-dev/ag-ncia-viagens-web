
const imageBanner =document.querySelector('#imagemBanner');
const btEsq = document.querySelector('#btesq');
const btDir =document.querySelector('#btdir');
let atual = 0;

let fotos= [
    'imgs/maldivas.jpg',
    'imgs/riodejaneiro.jpg',
    'imgs/paris.webp',
    'imgs/salvador.jpg',
    'imgs/camposjordao.jpg',
    'imgs/santiago.webp',
    'imgs/florida.jpg',
];

document.querySelector('#imagemBanner').src = fotos[atual];

btDir.addEventListener('click',()=>{
    $('#imagemBanner').fadeOut(400);
    atual++;
    if(atual>6){
        atual = 0;
    }
    $('#imagemBanner').fadeIn(0);
    document.querySelector('#imagemBanner').src = fotos[atual];
});


btEsq.addEventListener('click',()=>{
    atual--;
    if(atual<0){
        
        atual = 6;
    }
    document.querySelector('#imagemBanner').src = fotos[atual];
});




$('.assentos>div').click(function (e){
    e.preventDefault();
    ocupante = $(this).find('.ocupante').html();
    if(ocupante == ""){ 
        console.log("ocupante: "+ocupante);
        // o assento esta vazio, procedimento para ocupar
        nome = "";
        while(nome=="" || nome==null){
            nome = prompt("digite o nome do ocupante!");
        }
        console.log(nome);
        e.target.src = "imgs/cadeiravermelha.png";
        $(this).find('.ocupante').html(nome);
    }else{
            // o assento esta oculpado, procedimento para desoculpar
            resp = confirm("confirmar excluir a reserva?");
            console.log(resp);
            if(resp == true){
                e.target.src = "imgs/cadeiraazul.png";
                $(this).find('.ocupante').html("");
            }
    }
});




