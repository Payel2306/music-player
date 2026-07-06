// =========================
// Song List
// =========================

const songs = [
{
    title: "Jigad Da Tukda",
    artist: "Salim-Sulaiman",
    src: "songs/song1.mpeg",
    cover: "images/song1.png",
    color: "linear-gradient(135deg,#00c6ff,#0072ff)"
},
{
    title: "Barbaad",
    artist: "Shilpa Rao",
    src: "songs/song2.mpeg",
    cover: "images/song2.png",
    color: "linear-gradient(135deg,#ff512f,#dd2476)"
},
{
    title: "Ban Ja Tuu",
    artist: "Charan Preet,Badshah",
    src: "songs/song3.mpeg",
    cover: "images/song3.png",
    color: "linear-gradient(135deg,#11998e,#38ef7d)"
},
{
    title: "Shammat",
    artist: "Ankit Tiwari",
    src: "songs/song4.mpeg",
    cover: "images/song4.png",
    color: "linear-gradient(135deg,#8e2de2,#ff6fd8)"
},
{
    title: "Bom Diggy",
    artist: "Zack Knight,Jasmin Walia",
    src: "songs/song5.mpeg",
    cover: "images/song5.png",
    color: "linear-gradient(135deg,#1d4350,#a43931)"
}
];

// =========================

const audio = document.getElementById("audio");

const cover = document.getElementById("cover");

const title = document.getElementById("title");

const artist = document.getElementById("artist");

const playBtn = document.getElementById("play");

const pauseBtn = document.getElementById("pause");

const prevBtn = document.getElementById("prev");

const nextBtn = document.getElementById("next");

const progress = document.getElementById("progress");

const volume = document.getElementById("volume");

const likeBtn = document.getElementById("like");

const background = document.querySelector(".background");

const playlist = document.querySelectorAll(".song");

let currentSong = 0;

// =========================

function loadSong(index){

audio.src = songs[index].src;

cover.src = songs[index].cover;

title.innerText = songs[index].title;

artist.innerText = songs[index].artist;

background.style.background = songs[index].color;

playlist.forEach(song=>song.classList.remove("active"));

playlist[index].classList.add("active");

}

loadSong(currentSong);

// =========================

playBtn.onclick = ()=>{

audio.play();

cover.classList.add("playing");

}

pauseBtn.onclick = ()=>{

audio.pause();

cover.classList.remove("playing");

}

// =========================

nextBtn.onclick = ()=>{

currentSong++;

if(currentSong>=songs.length){

currentSong=0;

}

loadSong(currentSong);

audio.play();

cover.classList.add("playing");

}

// =========================

prevBtn.onclick = ()=>{

currentSong--;

if(currentSong<0){

currentSong=songs.length-1;

}

loadSong(currentSong);

audio.play();

cover.classList.add("playing");

}

// =========================

audio.addEventListener("timeupdate",()=>{

const progressValue=(audio.currentTime/audio.duration)*100;

progress.value=progressValue || 0;

});

// =========================

progress.oninput=()=>{

audio.currentTime=(progress.value/100)*audio.duration;

}

// =========================

volume.oninput=()=>{

audio.volume=volume.value;

}

// =========================

playlist.forEach((item,index)=>{

item.addEventListener("click",()=>{

currentSong=index;

loadSong(currentSong);

audio.play();

cover.classList.add("playing");

});

});

// =========================

audio.addEventListener("ended",()=>{

currentSong++;

if(currentSong>=songs.length){

currentSong=0;

}

loadSong(currentSong);

audio.play();

});

// =========================

likeBtn.onclick=()=>{

likeBtn.classList.toggle("active");

if(likeBtn.classList.contains("active")){

likeBtn.innerHTML='<i class="fa-solid fa-heart"></i>';

}else{

likeBtn.innerHTML='<i class="fa-regular fa-heart"></i>';

}

};