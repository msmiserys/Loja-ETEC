const CorEscolhida = document.querySelectorAll("#CorEscolha");
const CordoRelogio = document.getElementById("CordoRelogio");
const CorRelogio = document.getElementById("CorRelogio");
const FotoEscolhida = document.querySelectorAll("#FotosRelogio");
const FotoPrincipal = document.getElementById("FotoMaior");
const TamanhoEscolhido = document.querySelectorAll(".Caixas");
const TamanhoCaixa = document.getElementById("Tamanho");
let Cor = "azul-inverno";
let Foto = "1";

for (let index = 0; index < CorEscolhida.length; index++)
{
    CorEscolhida[index].addEventListener('click', function()
    {
        for (let i = 0; i < CorEscolhida.length; i++) 
        {
            if(CorEscolhida[i].getAttribute("class",".CorEscolhida"))
            {
                CorEscolhida[i].classList.remove("CorEscolhida");
            }

            CorEscolhida[index].classList.add("CorEscolhida");
        }

        Cor = CorEscolhida[index].children[0].getAttribute("alt").toLowerCase();
        CordoRelogio.textContent = Cor;
        CorRelogio.textContent = CorEscolhida[index].children[0].getAttribute("alt");

        for (let a = 0; a < FotoEscolhida.length; a++)
        {
            FotoEscolhida[a].setAttribute("src", `images/images-${Cor}/imagem-${a}.jpeg`)
        }

        FotoPrincipal.setAttribute("src",`images/images-${Cor}/imagem-${Foto}.jpeg` )
    });
}

for (let g = 0; g < FotoEscolhida.length; g++) 
{
    FotoEscolhida[g].addEventListener('click', function()
    {
        for (let m = 0; m < FotoEscolhida.length; m++)
        {
           if(FotoEscolhida[m].getAttribute("class", ".FotoEscolhida"))
           {
                FotoEscolhida[m].classList.remove("FotoEscolhida");
           }
        }
        FotoEscolhida[g].classList.add("FotoEscolhida");

        Foto = g;
        FotoPrincipal.setAttribute("src", `images/images-${Cor}/imagem-${Foto}.jpeg` )
    });
}

for (let b = 0; b < TamanhoEscolhido.length; b++) 
{
    TamanhoEscolhido[b].addEventListener('click', function()
    {
        for (let c = 0; c < TamanhoEscolhido.length; c++) 
        {
            if(TamanhoEscolhido[c].getAttribute("class", ".TamanhoEscolhido"))
            {
                TamanhoEscolhido[c].classList.remove("TamanhoEscolhido");
                TamanhoEscolhido[c].classList.add("EscolherTamanho");
            }
            TamanhoEscolhido[b].classList.add("TamanhoEscolhido");
            TamanhoEscolhido[b].classList.remove("EscolherTamanho");

            TamanhoCaixa.textContent = TamanhoEscolhido[b].textContent;
        }
    })   
}
