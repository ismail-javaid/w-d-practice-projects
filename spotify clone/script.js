let currentsong = new Audio();
let songs;
let currfolder;
let cards = document.querySelector(".cards")

function formatTime(seconds) {
    let minutes = Math.floor(seconds / 60);
    let remainingSeconds = Math.floor(seconds % 60);

    return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
}

// console.log(formatTime(12));  // 00:12
// console.log(formatTime(75));  // 01:15
// console.log(formatTime(125)); // 02:05

async function getfunction(folder) {
    currfolder = folder;
    let a = await fetch(`http://127.0.0.1:5500/${folder}`)
    let response = await a.text();
    let div = document.createElement("div");
    div.innerHTML = response;
    let as = div.getElementsByTagName("a");

    songs = [];

    for (let i = 0; i < as.length; i++) {
        let element = as[i];
        if (element.href.endsWith(".mp3")) {
            songs.push(decodeURIComponent(element.href.split(`/${folder}/`)[1]));
        }

    }
    let songul = document.querySelector(".song").getElementsByTagName("ul")[0];
    songul.innerHTML = ""
    for (const song of songs) {
        songul.innerHTML = songul.innerHTML + `<li>
          <i class="fa-solid fa-music song-icon"></i>
                    <div class="info">
                        <div>${song}</div>
                        <div>Ismail</div>
                    </div>
                    <div class="playnow">
                        play now
                       <i class="hgi hgi-stroke hgi-rounded hgi-play-circle"></i>
                    </div> </li>`;
    }


    Array.from(document.querySelector(".song").getElementsByTagName("li")).forEach(e => {
        e.addEventListener("click", element => {

            playmusic(e.querySelector(".info").firstElementChild.innerHTML);

        })
    })

    return songs


}

const playmusic = (track) => {
    // let audio = new Audio("/songs/" + track);
    currentsong.src = `/${currfolder}/` + track;

    currentsong.play();
    play.src = "pause.svg";

    document.querySelector(".songinfo").innerHTML = track;
    document.querySelector(".songtime").innerHTML = "00:00 / 00:00";

}


async function displayalbum() {
    let a = await fetch(`http://127.0.0.1:5500/songs/`)
    let response = await a.text();
    let div = document.createElement("div");
    div.innerHTML = response
    let anchor = div.getElementsByTagName("a")
    let array = Array.from(anchor)
    for (let index = 0; index < array.length; index++) {
        const e = array[index];

        if (e.href.includes("/songs/")) {
    
            let folder = e.href.split("/").slice(-1)[0]
            let a = await fetch(`http://127.0.0.1:5500/songs/${folder}/info.json`)
            let response = await a.json();
            cards.innerHTML = cards.innerHTML + `  <div data-folder="${folder}" class="card1">
                        <i class="hgi hgi-stroke hgi-rounded hgi-play-circle-02"></i>
                        <img src="/songs/${folder}/cover.jpg" alt="">
                        <div>
                            <p>${response.title}</p>
                            
                        </div>
                        <p>${response.description}</p>
                    </div>`
    
        }
    }
    Array.from(document.getElementsByClassName("card1")).forEach(e => {

        e.addEventListener("click", async item => {


            songs = await getfunction(`songs/${item.currentTarget.dataset.folder}`)
        })

    })

}

async function main() {
    await getfunction("songs/cs");
    currentsong.src = "/songs/" + songs[0];
    document.querySelector(".songinfo").innerHTML = decodeURI(songs[0]);

    displayalbum()



    play.addEventListener("click", () => {
        if (currentsong.paused) {
            currentsong.play();
            play.src = "pause.svg";
        } else {
            currentsong.pause();
            play.src = "play.svg";
        }
    });

    currentsong.addEventListener("timeupdate", () => {
        // console.log(currentsong.currentTime, currentsong.duration);
        document.querySelector(".songtime").innerHTML = `${formatTime(currentsong.currentTime)} / ${formatTime(currentsong.duration)}`;
        document.querySelector(".circle").style.left = `${(currentsong.currentTime / currentsong.duration) * 100}%`;
        document.querySelector(".seekbar").addEventListener("click", (e) => {
            let rect = e.target.getBoundingClientRect();
            let percentage = (e.offsetX / rect.width) * 100;
            currentsong.currentTime = (percentage / 100) * currentsong.duration;
        })
    })

    let hamburger = document.querySelector(".hamburger");
    let left = document.querySelector(".left");

    hamburger.addEventListener("click", () => {

        left.classList.toggle("active");

        if (left.classList.contains("active")) {
            hamburger.classList.remove("hgi-menu-01");
            hamburger.classList.add("hgi-cancel-01");
        } else {
            hamburger.classList.remove("hgi-cancel-01");
            hamburger.classList.add("hgi-menu-01");
        }

    });

    previous.addEventListener("click", () => {
        let index = songs.indexOf(decodeURIComponent(currentsong.src.split("/").slice(-1)[0]));
        if ((index - 1) >= 0) {
            playmusic(songs[index - 1])

        }
    })

    next.addEventListener("click", () => {
        let index = songs.indexOf(
            decodeURIComponent(currentsong.src.split("/").slice(-1)[0]))
        if (index + 1 < songs.length) {

            playmusic(songs[index + 1])
        }

    })
    document.querySelector(".volume").getElementsByTagName("input")[0].addEventListener("change", (e) => {

        currentsong.volume = parseInt(e.target.value) / 100
    })




    document.querySelector(".volume>img").addEventListener("click", e => {

        if (e.target.src.includes("volume.svg")) {
            e.target.src = "mute.svg";
            currentsong.volume = 0;

            document.querySelector(".volume").getElementsByTagName("input")[0].value = 0;

        } else {
            e.target.src = "volume.svg";
            currentsong.volume = 1;

            document.querySelector(".volume").getElementsByTagName("input")[0].value = 100;
        }

    });




}


main();