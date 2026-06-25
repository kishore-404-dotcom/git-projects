let timerDisplay = document.querySelector("#timerDisplay");
let theTimer = 0;
let myTimer ;


startbtn.addEventListener("click",function(){

    myTimer = setInterval(function() {
    theTimer++;

    // theTimer = theTimer + 1;

    timerDisplay.innerHTML = theTimer;
}, 1000);
})


stopbtn.addEventListener("click",
    function(){

    clearInterval(myTimer);
    timerDisplay.innerHTML="0";

})

