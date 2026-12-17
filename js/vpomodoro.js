let vdoroTimeM = 25;
let vdoroTimeMNow = 25;
let vdoroTimeSNow = 0;
let vdoroTimeMNowStr = 25;
let vdoroTimeSNowStr = 0;
let vdoroTimeAllS = -1;
let vdoroTimeNowStr = "25:00";
let isTicking = false;
let setintervalId = null;
let serAutosaveIntervalld = null;
let dorostatus = true;
let vdoroTimeMRest = 5;
let doroCount = 0;
let allDoroCount = 0;
let bigRestDistantCount = 0;
let allTimeCount = 0;
let allTimeCountStr;
let tipAudio = true;
const workAudio = new Audio("./audio/willFocus.mp3");
const restAudio = new Audio("./audio/willRest.mp3");
const nowTime = document.getElementById("now-time");
const maxMin = document.getElementById("max-min");
const maxMinRest = document.getElementById("max-min-rest");
const pauseicon = document.getElementById("pausebutton");
const timeProg = document.getElementById("time-prog");
const doroStatus = document.getElementById("doro-status");
const doroCounter = document.getElementById("doro-count");
const bigRestDistant = document.getElementById("big-rest-distance");
const allTimeCounter = document.getElementById("all-time-count");
const tipMuteButton = document.getElementById("tip-mute-button");
const allDoroCounter = document.getElementById("all-doro-count");
function setTime(isAdd, time) {
	if (isAdd) {
		addTime(time);
		stop();
	} else {
		lessTime(time);
		stop();
	}
}

function setTimeRest(isAdd, time) {
	if (isAdd) {
		addTimeRest(time);
		stop();
	} else {
		lessTimeRest(time);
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
	if (vdoroTimeM - time > 0) {
		vdoroTimeM -= time;
		maxMin.innerHTML = vdoroTimeM;
	} else {
		vdoroTimeM = 1;
		maxMin.innerHTML = vdoroTimeM;
	}

}

function addTimeRest(time) {
	if (vdoroTimeMRest + time <= 60) {
		vdoroTimeMRest += time;
		maxMinRest.innerHTML = vdoroTimeMRest;
	} else {
		vdoroTimeMRest = 60;
		maxMinRest.innerHTML = vdoroTimeMRest;
	}
}

function lessTimeRest(time) {
	if (vdoroTimeMRest - time > 0) {
		vdoroTimeMRest -= time;
		maxMin.innerHTML = vdoroTimeMRest;
	} else {
		vdoroTimeMRest = 1;
		maxMin.innerHTML = vdoroTimeMRest;
	}

}


function startOrPause() {
	if (isTicking) {
		isTicking = false;
		pauseicon.src = "./img/pomodoro/play.png";
		clearInterval(setintervalId);
		clearInterval(serAutosaveIntervalld);
		setintervalId = null;
	} else {
		isTicking = true;
		if (vdoroTimeAllS <= 0) {
			vdoroTimeAllS = 60 * vdoroTimeM;
		}
		pauseicon.src = "./img/pomodoro/pause.png"
		setintervalId = setInterval(ticking, 1000);
		serAutosaveIntervalld = setInterval(autoSave, 3000)
	}
}
function mute() {
	if (tipAudio) {
		tipAudio = false
		tipMuteButton.src = "./img/pomodoro/mute.png";
	} else {
		tipAudio = true;
		tipMuteButton.src = "./img/pomodoro/unmute.png";
	}
}
function ticking() {
	vdoroTimeAllS--;
	vdoroTimeMNow = Math.floor(vdoroTimeAllS / 60);
	vdoroTimeSNow = vdoroTimeAllS % 60;
	if (vdoroTimeMNow < 10) {
		vdoroTimeMNowStr = "0" + vdoroTimeMNow;
	} else {
		vdoroTimeMNowStr = vdoroTimeMNow + "";
	}
	if (vdoroTimeSNow < 10) {
		vdoroTimeSNowStr = "0" + vdoroTimeSNow;
	} else {
		vdoroTimeSNowStr = vdoroTimeSNow + "";
	}
	if (dorostatus) {
		addSum();
	}
	vdoroTimeNowStr = "" + vdoroTimeMNowStr + ":" + vdoroTimeSNowStr;
	nowTime.innerHTML = vdoroTimeNowStr;
	timeProg.value = vdoroTimeAllS / (60 * vdoroTimeM);
	if (vdoroTimeAllS <= 0) {
		playTip();
		clearInterval(setintervalId);
		setintervalId = null;
		if (dorostatus) {
			dorostatus = false;
			vdoroTimeAllS = 60 * vdoroTimeMRest;
			doroStatus.innerHTML = "休息时间";
			doroCount++;
			allDoroCount++;
			if (doroCount % 4 === 0) {
				vdoroTimeAllS = 180 * vdoroTimeMRest;
			}
			doroCounter.innerHTML = doroCount;
			bigRestDistantCount = 4 - doroCount % 4;
			if (bigRestDistantCount === 4) {
				bigRestDistant.innerHTML = "Now";
			} else {
				bigRestDistant.innerHTML = bigRestDistantCount;
			}
		} else {
			dorostatus = true;
			vdoroTimeAllS = 60 * vdoroTimeM;
			doroStatus.innerHTML = "专注时间";
		}
		setintervalId = setInterval(ticking, 1000);
	}
}

function playTip() {
	if (tipAudio) {
		if (dorostatus) {
			restAudio.play();
		} else {
			workAudio.play();
		}
	}
}
function restart() {
	isTicking = false;
	if (setintervalId !== null) {
		clearInterval(setintervalId);
		setintervalId = null;
	}
	vdoroTimeM = 25;
	vdoroTimeMRest = 5;
	vdoroTimeNowStr = 25 + ":" + "00";
	initvdoro();
}
function stop() {
	if (setintervalId !== null) {
		clearInterval(setintervalId);
		setintervalId = null;
	}
	if (vdoroTimeM < 10) {
		vdoroTimeMNowStr = "0" + vdoroTimeM;
	} else {
		vdoroTimeMNowStr = vdoroTimeM + "";
	}
	vdoroTimeNowStr = vdoroTimeMNowStr + ":" + "00"
	initvdoro();
}


function addSum() {
	allTimeCount++;
	allTimeCountStr = Math.floor(allTimeCount / 3600) + ":" + Math.floor((allTimeCount % 3600) / 60) + ":" + allTimeCount % 60;
	allTimeCounter.innerHTML = allTimeCountStr;
	allDoroCounter.innerHTML = allDoroCount;
}

function autoSave() {
	localStorage.setItem("allTimeCount", allTimeCount);
	localStorage.setItem("allDoroCount", allDoroCount);
}

function initvdoro() {
	pauseicon.src = "./img/pomodoro/play.png";
	nowTime.innerHTML = vdoroTimeNowStr;
	maxMin.innerHTML = vdoroTimeM;
	maxMinRest.innerHTML = vdoroTimeMRest;
	doroStatus.innerHTML = "专注时间";
	isTicking = false;
	timeProg.value = 1;
	vdoroTimeAllS = -1;
	dorostatus = true;
	allTimeCount = localStorage.getItem("allTimeCount") == null?0:localStorage.getItem("allTimeCount");
	allDoroCount = localStorage.getItem("allDoroCount")==null?0:localStorage.getItem("allDoroCount");
	allTimeCount--;
	addSum();
	allDoroCounter.innerHTML = allDoroCount;
}
initvdoro();