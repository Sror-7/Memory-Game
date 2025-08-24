

class Card{
activeCard = "";

    static CreatesCard()
    {
        //fill Array Images
        let Imgs = [[]];
        for(let i = 1;i <=10;i++)
            Imgs[i-1] = [0,'url("images/Card-Images/img-' + i + '.png")'];




        let box = document.querySelector('.box');
        for(let i = 1;i <= Imgs.length * 2;i++)
        {
        //Create Card Elements
        let CardContainer = document.createElement("div");
        CardContainer.classList.add("card-container");

        let Card = document.createElement("div");
        Card.classList.add("card");

        let front = document.createElement("div");
        front.classList.add("front");

        let back = document.createElement("div");
        back.classList.add("back");
        let RandomNumber = 0;
        while(true)
        {
            RandomNumber = Math.floor(Math.random() * ((Imgs.length - 0) - 1 + 1) + 0);
            if(Imgs[RandomNumber][0] == 2)
                Imgs.slice(RandomNumber,1);
            else 
            break;
        }
        
        back.style.backgroundImage = Imgs[RandomNumber][1];
        Imgs[RandomNumber][0]++;


        //Append Elements
        Card.appendChild(front);
        Card.appendChild(back);
        CardContainer.appendChild(Card);
        box.appendChild(CardContainer);
        }


    }
    static CardOnClick()
    {
        let CardContainer = document.querySelectorAll(".card-container");
        let activeCard = null;
        for(let i = 0;i < CardContainer.length;i++)
        {
CardContainer[i].addEventListener("click", async function(e){
    if(CardContainer[i].classList.contains("active"))
        return;

    CardContainer[i].classList.add("active");
    
    if(activeCard == null)
        activeCard = CardContainer[i];
    
    else
    {
        if(activeCard.querySelector(".back").style.backgroundImage != CardContainer[i].querySelector(".back").style.backgroundImage)
        {
            let score = document.querySelector(".container .info .score span");
            score.textContent = parseInt(score.textContent) + 1;
            console.log(score.textContent);
            await new Promise(resolve => setTimeout(resolve,600));
            if(activeCard != null)
                activeCard.classList.remove("active");
            
                CardContainer[i].classList.remove("active");
            
            
        }
        activeCard = null;

    }
});
        }
    }
    static async MakeAllCardsActiveOrNot(add = true,millisecond = 0)
    {
        let CardContainer = document.querySelectorAll(".card-container");
        for(let i = 0;i < CardContainer.length;i++)
        {
            await new Promise(resolve => setTimeout(resolve,millisecond));
            if(add)
            CardContainer[i].classList.add("active");
        else
        CardContainer[i].classList.remove("active");
        
        }
    }
}
class Game{
    
static ButtonOnClick()
{
 let button = document.querySelector(".container .info button");   
 button.addEventListener('click',async function(e){
let con = confirm("Are you sure you want restart Game?");
if(con)
{
   await Card.MakeAllCardsActiveOrNot(false)
   await new Promise(resolve => setTimeout(resolve,1000));
window.location.reload();

}
 });
}

}
function readInformation()
{
let name = document.querySelector(".container .info .player-name span");
name.textContent = localStorage.getItem("name");
}
function Start()
{
    readInformation();
    Card.CreatesCard();
    Card.CardOnClick();
    Game.ButtonOnClick();
}
Start();