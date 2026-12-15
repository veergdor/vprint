let vdoroTimeM = 25; 
let vdoroTimeMNow = 25;
let vdoroTimeSNow = 0;
let vdoroTimeMNowStr = 25;
let vdoroTimeSNowStr = 0;
let vdoroTimeAllS = -1;
let vdoroTimeNowStr="25:00";
let isTicking = false;
let setintervalId=null;
const nowTime = document.getElementById("now-time");
const maxMin = document.getElementById("max-min");
const pauseicon = document.getElementById("pausebutton");
const timeProg = document.getElementById("time-prog");
function setTime(isAdd, time) {
    if (isAdd) {
        addTime(time);
		stop();
    } else {
        lessTime(time);
		stop();
    }
}

function addTime(time) {
    if (isTicking) {
    }
    if (vdoroTimeM + time <= 60) {
        vdoroTimeM += time;
        maxMin.innerHTML = vdoroTimeM;
    } else {
        vdoroTimeM = 60;
        maxMin.innerHTML = vdoroTimeM;
    }
}

function lessTime(time) {
    if (isTicking) {
        
    }
    if (vdoroTimeM - time > 0) {
        vdoroTimeM -= time;
        maxMin.innerHTML = vdoroTimeM;
    } else {
        vdoroTimeM = 1;
        maxMin.innerHTML = vdoroTimeM;
    }

}

function startOrPause() {
    if (isTicking) {
        isTicking = false;
        pauseicon.src = "./img/pomodoro/play.png";
			  clearInterval(setintervalId);
			setintervalId=null;
    } else {
        isTicking = true;
			if(vdoroTimeAllS<=0){
				vdoroTimeAllS = 60 * vdoroTimeM;
			}
        pauseicon.src = "./img/pomodoro/pause.png"
        setintervalId = setInterval(ticking, 1000);
}
    }

function ticking() {
    vdoroTimeAllS--;
    vdoroTimeMNow = Math.floor(vdoroTimeAllS / 60);
    vdoroTimeSNow = vdoroTimeAllS % 60;
    if (vdoroTimeMNow < 10) {
        vdoroTimeMNowStr = "0"+ vdoroTimeMNow ;
    } else {
        vdoroTimeMNowStr = vdoroTimeMNow + "";
    }
    if (vdoroTimeSNow < 10) {
        vdoroTimeSNowStr = "0"+vdoroTimeSNow ;
    } else {
        vdoroTimeSNowStr = vdoroTimeSNow + "";
    }
    vdoroTimeNowStr = "" + vdoroTimeMNowStr + ":" + vdoroTimeSNowStr;
    nowTime.innerHTML = vdoroTimeNowStr;
    timeProg.value = vdoroTimeAllS / (60 * vdoroTimeM);
    if (vdoroTimeAllS <= 0) {
        clearInterval(setintervalId);
			setintervalId=null;
    }
}

function restart() {
	isTicking=false;
	if(setintervalId!==null){
		clearInterval(setintervalId);
		setintervalId=null;
	}
	vdoroTimeM=25;
	vdoroTimeNowStr=25+":"+"00";
	initvdoro();
}
function stop() {
	if(setintervalId!==null){
	clearInterval(setintervalId);
	setintervalId=null;
	}
	if(vdoroTimeM<10){
		vdoroTimeMNowStr="0"+vdoroTimeM;
	}else{
		vdoroTimeMNowStr=vdoroTimeM+"";
	}
	vdoroTimeNowStr=vdoroTimeMNowStr+":"+"00"
	initvdoro();
}




function initvdoro() {
	pauseicon.src = "./img/pomodoro/play.png";
    nowTime.innerHTML = vdoroTimeNowStr;
    maxMin.innerHTML = vdoroTimeM;
	isTicking=false;
	timeProg.value=1;
	vdoroTimeAllS=-1;
	
	
}
initvdoro();