document.getElementById('site-header').innerText = mySiteData.siteTitle;
document.getElementById('status-text').innerText = mySiteData.statusUpdate;
document.getElementById('terminal-title').innerText = mySiteData.terminalTitle;
document.getElementById('terminal-text').innerText = mySiteData.terminalText;

document.getElementById('pet-name').innerText = mySiteData.pet.name;
const petImg = document.getElementById('pet-image');
petImg.src = mySiteData.pet.image;
petImg.style.maxWidth = "100%"; 
petImg.style.borderRadius = "4px"; 

const petSpeech = document.getElementById('pet-speech');
let speechTimer;

petImg.onclick = () => {
    const phrases = mySiteData.pet.greetings;
    const randomIndex = Math.floor(Math.random() * phrases.length);
    petSpeech.innerText = phrases[randomIndex];
    
    clearTimeout(speechTimer);
    speechTimer = setTimeout(() => { petSpeech.innerText = ""; }, 3000);
};

function loadPage(pageId) {
    const page = mySiteData.pages[pageId];
    if (page) {
        document.getElementById('main-title').innerText = page.title;
        document.getElementById('page-content').innerHTML = page.content;
    }
}

const navList = document.getElementById('nav-list');
mySiteData.navigation.forEach(item => {
    let li = document.createElement('li');
    li.innerHTML = `<a href="#" onclick="loadPage('${item.pageId}'); return false;">${item.name}</a>`;
    navList.appendChild(li);
});

const badgesList = document.getElementById('badges-list');
mySiteData.badges.forEach(badge => {
    let a = document.createElement('a');
    a.href = badge.link;
    a.target = "_blank";
    a.innerHTML = `<img src="${badge.image}" alt="web badge">`;
    badgesList.appendChild(a);
});

document.getElementById('music-title').innerText = mySiteData.music.title;
const audioPlayer = document.getElementById('bg-music');

let currentTrackIndex = 0;
audioPlayer.src = mySiteData.music.tracks[currentTrackIndex];

audioPlayer.addEventListener('ended', () => {
    currentTrackIndex++;
    if (currentTrackIndex >= mySiteData.music.tracks.length) {
        currentTrackIndex = 0;
    }
    audioPlayer.src = mySiteData.music.tracks[currentTrackIndex];
    audioPlayer.play();
});

loadPage('about');