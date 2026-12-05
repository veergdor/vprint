const defaultLocal = { lat: 39.9042, lon: 116.4074, name: "北京" };
const WMO = {
    0: '晴', 1: '大部晴朗', 2: '局部多云', 3: '阴',
    45: '雾', 48: '雾凇', 51: '小毛毛雨', 53: '毛毛雨', 55: '大毛毛雨',
    61: '小雨', 63: '中雨', 65: '大雨', 71: '小雪', 73: '中雪', 75: '大雪', 77: '雪粒',
    80: '小阵雨', 81: '中阵雨', 82: '大阵雨', 85: '阵雪', 86: '强阵雪',
    95: '雷暴', 96: '雷暴伴冰雹', 99: '强雷暴伴冰雹'
};
const WMOICONS = {
    0: "./img/weather/晴.png", 2: "./img/weather/晴.png", 3: "./img/weather/多云.png",
    45: "./img/weather/雾.png", 48: "./img/weather/雾凇.png", 51: "./img/weather/毛毛雨.png",
    53: "./img/weather/毛毛雨.png", 55: "./img/weather/毛毛雨.png", 61: "./img/weather/小雨.png",
    63: "./img/weather/中雨.png", 65: "./img/weather/暴雨.png", 71: "./img/weather/小雪.png",
    73: "./img/weather/中雪.png", 75: "./img/weather/暴雪.png", 77: "./img/weather/小雪.png",
    80: "./img/weather/小雨.png", 81: "./img/weather/中雨.png", 82: "./img/weather/暴雨.png",
    85: "./img/weather/阵雪.png", 86: "./img/weather/阵雪.png", 95: "./img/weather/雷电.png",
    96: "./img/weather/雷暴冰雹.png", 99: "./img/weather/雷暴冰雹.png"
};
const cacheKey = "weatherCache"
const cacheTtl = 30 * 60 * 1000;
const daylist = ["星期一", "星期二", "星期三", "星期四", "星期五", "星期六", "星期日"];



async function loadWeather(lat, lon, name) {
    const elTemp = document.getElementById("temp");
    const elDesc = document.getElementById("desc");
    const elCity = document.getElementById("city");
    const weatherLogosPanel = document.getElementById("weathericon");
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
            + `&current=temperature_2m,weather_code,wind_speed_10m`
            + `&timezone=auto`;

        const ctl = new AbortController();
        const timer = setTimeout(() => ctl.abort(), 8000);
        const res = await fetch(url, { signal: ctl.signal });
        clearTimeout(timer);
 
        if (res.status === 429) throw new Error('rate limited');
        if (!res.ok) throw new Error('HTTP ' + res.status);

        const json = await res.json();
        const c = json.current;

        const data = {
            temp: Math.round(c.temperature_2m),
            code: c.weather_code,
            wind: Math.round(c.wind_speed_10m)
        };

        localStorage.setItem(cacheKey, JSON.stringify({ t: Date.now(), d: data }));
        render(data);
    } catch (e) {
        if (cached) render(cached.d);
        else elDesc.textContent = '天气稍后更新';
    }

    function render(d) {
        elTemp.textContent = d.temp + '°C';
        elDesc.textContent = (WMO[d.code] || '未知');
        weatherLogosPanel.src = WMOICONS[d.code];
        // elDesc.textContent = (WMO[d.code] || '未知') + ' · ' + d.wind + ' km/h';
        elCity.textContent = name;

    }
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
    console.log(lat);
    console.log(lon);
    loadWeather(lat, lon, name);
}

const hour = document.getElementById("hour");
const min = document.getElementById("minutes");
const sec = document.getElementById("seronds");
const years = document.getElementById("years");
const months = document.getElementById("months");
const dates = document.getElementById("date");
const days = document.getElementById("days");
function update() {
    var time = new Date();
    var nhour = time.getHours();
    var nmin = time.getMinutes();
    var nsec = time.getSeconds();
    var nyears = time.getFullYear();
    var nmonth = time.getMonth() + 1;
    var ndate = time.getDate();
    var ndays = time.getDay();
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
    hour.innerText = nhour;
    min.innerText = nmin;
    sec.innerText = nsec;
    years.innerText = nyears;
    months.innerText = nmonth;
    dates.innerText = ndate;
    days.innerText = daylist[ndays];
}
update();
setInterval(update, 1000);
refresh();
setInterval(refresh, 30 * 60 * 1000);