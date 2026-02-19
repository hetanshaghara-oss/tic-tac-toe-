//acess the all element 

let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn")
let newGameBtn = document.querySelector(".new-game");
let msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg"); 

// pick the turn 
 let turn0 = true;  // plaerX , player0

// win Pattrens

const winPatterns =[
    [0,1,2], // patern[0]  but 1 is the 
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];

// we try to somothing happpened to whenever try to click the button
// we can help to acchive with event

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
      
       if (turn0 === true){  // player 0 
         box.innerText = "0";
          turn0 = false;
       }
       else{   // player X
       
        box.innerText = "X";
         turn0 = true;
       };
           box.disabled = true; // if you click two time on the button then text do not change        

           checkWinner (); // call the check winner function


   
    });

});
    
 
const disableBoxes =() =>{ // winnwe madya pacchi koi pan button work kare nai
   for(let box of boxes ){
      box.disabled =true;
   }
}
  const  anableBoxes = () =>{
   for(let  box of boxes){
      box.disabled = false;
      box.innerText ="";
   }
};

 const resetGame = () => {
   turn0 = true;
   anableBoxes();
   msgcontainer.classList.add("hide"); // game reset tahta aa button hide thai jay
 };
  
  const showWinner = (winner) =>{
      msg.innerText =` Congratulation, Winnwr is ${winner} `;
      msgcontainer.classList.remove("hide");
       disableBoxes();
  }
 const checkWinner =() =>{
    for(let patten of winPatterns){
        
        let pos1Val = boxes[patten[0]].innerText;   // aa 3ney box ni under kai value che te mate che 
           let pos2Val = boxes[patten[1]].innerText; // second box ma kai value che?
              let pos3Val = boxes[patten[2]].innerText;  // third box ma kai value che?
       if ( pos1Val !="" && pos2Val !=""&& pos3Val !="" ){
          if(pos1Val === pos2Val && pos2Val === pos3Val){
            console.log("winner",pos1Val);
           
            showWinner();
          }
       }
    }
 };

newGameBtn.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);







