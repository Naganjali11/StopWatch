let timerElem=document.getElementById("timer");
let millisec=0;
let sec=0;
let min=0;
let isTimerStarted=false;
let interval=null;

function start(){
    if(isTimerStarted==true){
        return;
    }

    isTimerStarted=true;
    interval=setInterval(function(){
        millisec+=100;
        if(millisec>=1000){
            sec++;
            millisec=0;  
        }
        if(sec>=60){
            min++;
            millisec=0;
            sec=0;
        }

        let secZero=sec>9?"":"0";
        let minZero=min>9?"":"0";
        let  time=`${minZero}${min} : ${secZero}${sec} : ${millisec}`;
        timerElem.innerText=time;
    },100)
}

function stop(){
    clearInterval(interval);
    isTimerStarted=false;
}


function reset(){
    clearInterval(interval);
    millisec=0;
    sec=0;
    min=0;
    let time = `00 : 00 : 000`;
    timerElem.innerText = time;
    isTimerStarted=false;


}

