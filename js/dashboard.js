

let needReLoadWeather = 3;
const defaultLocal = { lat: 39.9042, lon: 116.4074, name: "北京" };
const WMO = {
    0: '晴', 1: '大部晴朗', 2: '局部多云', 3: '阴',
    45: '雾', 48: '雾凇', 51: '小毛毛雨', 53: '毛毛雨', 55: '大毛毛雨',
    61: '小雨', 63: '中雨', 65: '大雨', 71: '小雪', 73: '中雪', 75: '大雪', 77: '雪粒',
    80: '小阵雨', 81: '中阵雨', 82: '大阵雨', 85: '阵雪', 86: '强阵雪',
    95: '雷暴', 96: '雷暴伴冰雹', 99: '强雷暴伴冰雹'
};
const dirs = ['北', '北东北', '东北', '东东北', '东', '东东南', '东南', '南东南',
    '南', '南西南', '西南', '西西南', '西', '西西北', '西北', '北西北'];
const moonsataus = {
    "NEW_MOON": "./img/moons/new.png",
    "WAXING_CRESCENT": "./img/moons/waxing-crescent.png",
    "FIRST_QUARTER": "./img/moons/first-quarter.png",
    "WAXING_GIBBOUS": "./img/moons/waxing-gibbous.png",
    "FULL_MOON": "./img/moons/full.png",
    "WANING_GIBBOUS": "./img/moons/waning-gibbous.png",
    "LAST_QUARTER": "./img/moons/last-quarter.png",
    "WANING_CRESCENT": "./img/moons/waning-crescent.png"
}
const WMOICONS = {
    0: "./img/weather/晴.png",1: "./img/weather/晴.png", 2: "./img/weather/晴.png", 3: "./img/weather/多云.png",
    45: "./img/weather/雾.png", 48: "./img/weather/雾凇.png", 51: "./img/weather/毛毛雨.png",
    53: "./img/weather/毛毛雨.png", 55: "./img/weather/毛毛雨.png", 61: "./img/weather/小雨.png",
    63: "./img/weather/中雨.png", 65: "./img/weather/暴雨.png", 71: "./img/weather/小雪.png",
    73: "./img/weather/中雪.png", 75: "./img/weather/暴雪.png", 77: "./img/weather/小雪.png",
    80: "./img/weather/小雨.png", 81: "./img/weather/中雨.png", 82: "./img/weather/暴雨.png",
    85: "./img/weather/阵雪.png", 86: "./img/weather/阵雪.png", 95: "./img/weather/雷电.png",
    96: "./img/weather/雷暴冰雹.png", 99: "./img/weather/雷暴冰雹.png"
};
const monthDays = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const cacheKey = "weatherCache"
const cacheTtl = 30 * 60 * 1000;
const daylist = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"];

async function loadWeather(lat, lon, name) {
    const elTemp = document.getElementById("temp");
    const elDesc = document.getElementById("desc");
    const elCity = document.getElementById("city");
    const weatherLogosPanel = document.getElementById("weathericon");
    const feeltemp = document.getElementById("feeltemp");
    const windlevel = document.getElementById("windlevel");
    const gust = document.getElementById("gust");
    const windLogosPanel = document.getElementById("wind-icon");
    const dayStuts = document.getElementById("day-status");
    const humidity = document.getElementById("humidity");
    const dayStatusNextTime = document.getElementById("day-status-next-time");
    const precipitation = document.getElementById("precipitation");
    let cached = null;
    try {
        cached = JSON.parse(localStorage.getItem(cacheKey));
        if (cached && Date.now() - cached.t > cacheTtl) cached = null;
    } catch (e) { }
    if (cached) {
        render(cached.d);
        return;
    }
    try {
        const url = `https://api.open-meteo.com/v1/forecast`
            + `?latitude=${lat}&longitude=${lon}`
            + `&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,`
            + `weather_code,wind_speed_10m,wind_direction_10m,wind_gusts_10m`
            + `&wind_speed_unit=kmh`
            + `&daily=sunrise,sunset,precipitation_sum`
            + `&timezone=auto`;

        const ctl = new AbortController();
        const timer = setTimeout(() => ctl.abort(), 8000);
        const res = await fetch(url, { signal: ctl.signal });
        clearTimeout(timer);

        if (res.status === 429) throw new Error('rate limited');
        if (!res.ok) throw new Error('HTTP ' + res.status);

        const json = await res.json();
        const c = json.current;
        const d = json.daily;
        const data = {
            //气温
            temp: Math.round(c.temperature_2m),
            //体感气温
            feels: Math.round(c.apparent_temperature),
            //湿度
            humidity: c.relative_humidity_2m,
            //天气
            code: c.weather_code,
            //黑白天
            isDay: c.is_day === 1,
            //风速
            wind: Math.round(c.wind_speed_10m),
            //阵风
            gust: Math.round(c.wind_gusts_10m),
            //角度
            windDir: Math.round(c.wind_direction_10m) + 180,
            //日出时间
            rise: d.sunrise[0].slice(11),
            //日落时间
            set: d.sunset[0].slice(11),
            //降水量
            precipitation: d.precipitation_sum[0]
        };

        localStorage.setItem(cacheKey, JSON.stringify({ t: Date.now(), d: data }));
        render(data);
        needReLoadWeather = 3;
    } catch (e) {
        if (cached) render(cached.d);
        else elDesc.textContent = '请稍后...';
        sleep(3000+3000*(3-needReLoadWeather));
        if (needReLoadWeather > 0) {
            needReLoadWeather--;
            loadWeather(lat, lon, name);
        } else {
            elDesc.textContent = '获取失败..';
        }
    }

    function render(d) {
        elTemp.textContent = d.temp + '°C';
        elDesc.textContent = (WMO[d.code] || '未知');
        weatherLogosPanel.src = WMOICONS[d.code];
        elCity.textContent = name;
        feeltemp.innerHTML = d.feels + '°C';
        windlevel.innerHTML = windToLevel(d.wind) + "级";
        gust.innerHTML = d.gust + "km/h";
        windLogosPanel.style = "transform:rotate(" + d.windDir + "deg)";
        if (d.isDay) {
            dayStuts.src = "./img/weather/日落.png";
        } else {
            dayStuts.src = "./img/weather/日出.png";
        }
        humidity.innerHTML = d.humidity + "%";
        dayStatusNextTime.innerHTML = d.isDay ? d.set : d.rise;
        precipitation.innerHTML = d.precipitation + "mm";
    }
}
function windToLevel(vlaue) {
    if (vlaue <= 1) {
        return "0";
    }
    if (vlaue <= 5) {
        return "1";
    }
    if (vlaue <= 11) {
        return "2";
    }
    if (vlaue <= 19) {
        return "3";
    }
    if (vlaue <= 28) {
        return "4";
    }
    if (vlaue <= 38) {
        return "5";
    }
    if (vlaue <= 49) {
        return "6";
    }
    if (vlaue <= 61) {
        return "7";
    }
    if (vlaue <= 74) {
        return "8";
    }
    if (vlaue <= 88) {
        return "9";
    }
    if (vlaue <= 102) {
        return "10";
    }
    if (vlaue <= 117) {
        return "11";
    }
    if (vlaue <= 133) {
        return "12";
    }
    return "12+";
}

function getLocation() {
    return new Promise(resolve => {
        navigator.geolocation?.getCurrentPosition(
            p => resolve({
                lat: +p.coords.latitude.toFixed(4),
                lon: +p.coords.longitude.toFixed(4),
                name: "当前位置"
            }),
            () => resolve(defaultLocal),
            { timeout: 5000, maximumAge: 30 * 60 * 1000, enableHighAccuracy: false }
        );
    });
}

async function refresh() {
    const { lat, lon, name } = await getLocation();
    loadWeather(lat, lon, name);
}

const hour = document.getElementById("hour");
const min = document.getElementById("minutes");
const sec = document.getElementById("seronds");
const years = document.getElementById("years");
const months = document.getElementById("months");
const dates = document.getElementById("date");
const days = document.getElementById("days");
const todayProgress = document.getElementById("today-progress");
const todayProgressVlaue = document.getElementById("today-progress-vlaue");
const yearsProgressValue = document.getElementById("years-progress-value");
const yearsProgress = document.getElementById("years-progress");
const nowRunningTimesDayHours = document.getElementById("nowrunningtimes-dayhours");
const nowRunningTimesMinSecs = document.getElementById("nowrunningtimes-minsecs");
function update() {
    var time = new Date();
    var nhour = time.getHours();
    var nmin = time.getMinutes();
    var nsec = time.getSeconds();
    var nyears = time.getFullYear();
    var nmonth = time.getMonth() + 1;
    var ndate = time.getDate();
    var ndays = time.getDay();
    var todaySum = nhour * 3600 + nmin * 60 + nsec;
    var todayPr = (todaySum / 86400) * 100;
    todayPr = todayPr.toFixed(3);
    if (nyears % 4 === 0 && nyears % 100 !== 0 || nyears % 400 === 0) {
        monthDays[1] = 29;
    }
    var nowDaysSum = getDaysSum(time);
    var yearDaysSum = 0;
    var nowDaysSecSum = nowDaysSum * 86400 + todaySum;
    var yearDaysSecSum = 0;
    for (var i = 0; i <= 11; i++) {
        yearDaysSum += monthDays[i];
    }
    yearDaysSecSum = yearDaysSum * 86400;
    var yearProgress = ((nowDaysSecSum / yearDaysSecSum) * 100).toFixed(3);
    nhour = nhour.toString();
    nmin = nmin.toString();
    nsec = nsec.toString();

    if (nhour.length === 1) {
        nhour = "0" + nhour;
    }
    if (nmin.length === 1) {
        nmin = "0" + nmin;
    }
    if (nsec.length === 1) {
        nsec = "0" + nsec;
    }

    const startTime = new Date("2026-12-03T00:00:00+08:00").getTime();
    const diffAllSeconds = Math.floor((time - startTime) / 1000);
    const diffDays = Math.floor(diffAllSeconds / 86400);
    const diffHours = Math.floor(diffAllSeconds % 86400 / 3600);
    const diffMinutes = Math.floor(diffAllSeconds % 3600 / 60);
    const diffSecs = diffAllSeconds % 60;
    hour.innerText = nhour;
    min.innerText = nmin;
    sec.innerText = nsec;
    years.innerText = nyears;
    months.innerText = nmonth;
    dates.innerText = ndate;
    days.innerText = daylist[ndays];
    todayProgress.value = todayPr;
    todayProgressVlaue.innerHTML = todayPr + "%";
    yearsProgressValue.innerHTML = yearProgress + "%";
    yearsProgress.value = yearProgress;
    nowRunningTimesDayHours.innerHTML = diffDays + "天" + diffHours + "时";
    nowRunningTimesMinSecs.innerHTML = diffMinutes + "分" + diffSecs + "秒";
}

function getDaysSum(time) {
    var month = time.getMonth();
    var date = time.getDate();
    var sumdate = 0;
    for (var i = 0; i < month; i++) {
        sumdate += monthDays[i];
    }
    return sumdate + date;
}
const nowsolar = document.getElementById("nowsolar");
const nextsolar = document.getElementById("nextsolar");
const nextsolardays = document.getElementById("nextsolardays");
const solarticons = document.getElementById("solarticons");
function setSolarTerms() {
    const lunar = Solar.fromDate(new Date()).getLunar();
    const prev = lunar.getPrevJieQi();
    const next = lunar.getNextJieQi();
    const today = Solar.fromDate(new Date());
    const days = next.getSolar().subtract(today);
    nowsolar.innerHTML = "当前节气:" + prev;
    nextsolar.innerHTML = "距下一节气:" + next;
    nextsolardays.innerHTML = "还有:" + days + "天";
    solarticons.src = "./img/solarterms/" + prev + ".png";
}
function setMoonIcon(phase) {
    const moonicon = document.getElementById("moonicon");
    moonicon.src = moonsataus[phase];
}
function sleep(ms) {
    return new Promise(resolve => {
        setTimeout(resolve, ms);
    })
}

update();
setInterval(update, 1000);
setSolarTerms();
setInterval(setSolarTerms, 3600 * 1000)
refresh();
setInterval(refresh, 30 * 60 * 1000);