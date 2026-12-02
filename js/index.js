const lang = Vue.ref('zh');
const pages = Vue.ref('./main.html')
let pause = 5000;

function initIframe() {
    const pr = document.getElementById("p-r");
    pr.src = pages.value + "?lang=" + lang.value;
    pause = 0;
}

function inputText() {
    const speed = 160;
    pause = 5000;
    let i = 0;
    const textpanel = document.getElementById("m-message");
    var temp;
    if (lang.value === "zh") {
        temp = "心情惬意,来杯Java吧";
    } else {
        temp = "Mood's mellow, time for some Java.";
    }
    textpanel.innerHTML = "";
    const timer = setInterval(() => {
        if (i < temp.length) {
            textpanel.innerHTML += temp.charAt(i);
            i++;
        } else {
            clearInterval(timer);
            setTimeout(() => {
                textpanel.innerHTML = "";
                setTimeout(() => {
                    inputText(); 
                }, 300);
            }, pause);
        }
    },speed)

}

function editPage(page) {
    const pr = document.getElementById("p-r");
    if (page === "main") {
        pr.src = "./main.html?lang=" + lang.value;
        pages.value = "./main.html";
    }
    if (page === "talks") {
        pr.src = "./community.html?lang=" + lang.value;
        pages.value = "./community.html";
    }
    if (page === "thecenology") {
        pr.src = "./thecenology.html?lang=" + lang.value;
        pages.value = "./thecenology.html";
    }
    if (page === "about") {
        pr.src = "./about.html?lang=" + lang.value;
        pages.value = "./about.html";
    }
}

Vue.createApp({
    computed: {
        t() {
            return mainLang[lang.value];
        },
        lang() {
            return lang.value;
        }
    },
    methods: {
        editLang() {
            lang.value = lang.value === 'zh' ? 'en' : 'zh';
            initIframe()
        }
    }
}).mount('#app');
initIframe();
inputText();
