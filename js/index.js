
const textpanel = document.getElementById("m-message");
const titleText = "心情惬意,来杯Java吧";
const speed = 80;
const delspeed = 40; 
const pause =3000;

async function textLoop() {

    while (true) {
        for (let i = 1; i <= titleText.length; i++){
            textpanel.innerHTML = titleText.substring(0, i);
            await sleep(speed);
        }

        await sleep(pause);

        for (let i = titleText.length - 1; i >= 0; i--){
            textpanel.innerHTML = titleText.substring(0, i);
            await sleep(delspeed);
        }
        await sleep(300)
    }

}

function sleep(ms) {
    return new Promise(resolve => {
        setTimeout(resolve, ms);
    })
}

function editPage(page) {
    const pr = document.getElementById("p-r");
    if (page === "main") {
        pr.src = "./main.html";
    }
    if (page === "talks") {
        pr.src = "./community.html";
    }
    if (page === "thecenology") {
        pr.src = "./thecenology.html";
    }
    if (page === "about") {
        pr.src = "./about.html";
    }
}
textLoop();
