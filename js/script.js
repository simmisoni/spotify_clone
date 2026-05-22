// js/script.js
let play = document.getElementById('play');
let playIcon = document.getElementById('play');
let progressBar = document.getElementById('progressBar');
let audio = new Audio();
let currentSongIndex = 0;

// Get all music cards
let musicCards = document.querySelectorAll('.music-card');
let nowBarImg = document.querySelector('.now-bar img');
let nowBarTitle = document.querySelector('.img-title-info');
let nowBarDesc = document.querySelector('.img-des-info');

// Get forward/backward buttons
let forwardBtn = document.getElementById('forward');
let backwardBtn = document.getElementById('backward');
let shuffleBtn = document.getElementById('shuffle');
let repeatBtn = document.getElementById('repeat');

// Set progress bar attributes
progressBar.min = 0;
progressBar.max = 100;
progressBar.value = 0;
progressBar.style.background = 'linear-gradient(to right, #21a600ff 0%, #333 0%)';

// Array of audio files (match with your music cards)
let audioFiles = [
    'Audio/1.mp3.mp3',  // Bairan
    'songs/Candy Shop Tony Kakkar 128 Kbps.mp3',  // Sheesha
    'songs/Pasoori_1.mp3',  // Pavazha Malli
    'Audio/4.mp3.mp3',  // Bairi
    'songs/Azul Lavish Dhiman 128 Kbps.mp3',  // Tu Na Samjhe
    'songs/DEEWANIYAT(KoshalWorld.Com).mp3',  // Tabaahi
    'songs/Dhundhala-(Mr-Jat.in).mp3',  // Aura
    'songs/Ghafoor The Bads Of Bollywood 128 Kbps.mp3',  // Ishqan De Lekhe
    'songs/Jhoom Sharaabi(KoshalWorld.Com).mp3',  // Ek Din
    'songs/KAALI-ACTIVA-SONG-8K-VIDEO-PIND-DE-GERHE-RUPINDER-HANDA-LATEST-PUNJABI-SONGS.mp3', // Deewaana
    // Add more for artists section if needed
];

// Click handler for music cards
musicCards.forEach((card, index) => {
    card.addEventListener('click', () => {
        console.log('Card clicked, index:', index, 'cards found:', musicCards.length);
        // Get song info from card
        let title = card.querySelector('.img-title').textContent;
        let description = card.querySelector('.img-description').textContent;
        let imgSrc = card.querySelector('img').src;
        
        // Update now playing bar
        nowBarTitle.textContent = title;
        nowBarDesc.textContent = description;
        nowBarImg.src = imgSrc;
        
        // Load and play the audio
        if (audioFiles[index]) {
            audio.src = audioFiles[index];
            audio.load();
            audio.play()
                .then(() => {
                    console.log(`Now playing: ${title} from ${audioFiles[index]}`);
                    playIcon.classList.remove('fa-circle-play');
                    playIcon.classList.add('fa-circle-pause');
                })
                .catch(error => {
                    console.error('Error playing audio:', error);
                    alert(`Could not play: ${title}.\nPath: ${audioFiles[index]}\nCheck console F12 for details.`);
                });
            
            currentSongIndex = index;
        } else {
            alert(`No audio file found for: ${title}`);
        }
    });
});

// Play/Pause functionality
play.addEventListener('click', () => {
    if (!audio.src) {
        alert('Please select a song first!');
        return;
    }
    
    if (audio.paused) {
        audio.play()
            .then(() => {
                playIcon.classList.remove('fa-circle-play');
                playIcon.classList.add('fa-circle-pause');
            })
            .catch(error => {
                console.error('Error playing audio:', error);
            });
    } else {
        audio.pause();
        playIcon.classList.remove('fa-circle-pause');
        playIcon.classList.add('fa-circle-play');
    }
});

// Update progress bar
audio.addEventListener('timeupdate', () => {
    if (audio.duration) {
        let progress = (audio.currentTime / audio.duration) * 100;
        progressBar.value = progress;
        progressBar.style.background = `linear-gradient(to right, #21a600ff ${progress}%, #333 ${progress}%)`;
    }
});

// Seek functionality
progressBar.addEventListener('input', function() {
    if (audio.duration) {
        let seekTime = (this.value / 100) * audio.duration;
        audio.currentTime = seekTime;
        this.style.background = `linear-gradient(to right, #21a600ff ${this.value}%, #333 ${this.value}%)`;
    }
});

// When audio ends
audio.addEventListener('ended', () => {
    playIcon.classList.remove('fa-circle-pause');
    playIcon.classList.add('fa-circle-play');
    progressBar.value = 0;
    progressBar.style.background = 'linear-gradient(to right, #21a600ff 0%, #333 0%)';
    
    // Auto play next song (optional)
    // if (currentSongIndex < musicCards.length - 1) {
    //     musicCards[currentSongIndex + 1].click();
    // }
});



// Error handling
audio.addEventListener('error', (e) => {
    console.error('Audio error:', e);
    playIcon.classList.remove('fa-circle-pause');
    playIcon.classList.add('fa-circle-play');
});

// Forward button
forwardBtn.addEventListener('click', () => {
    if (musicCards.length > 0 && audioFiles.length > 0) {
        currentSongIndex = (currentSongIndex + 1) % Math.min(musicCards.length, audioFiles.length);
        musicCards[currentSongIndex].click();
    }
});

// Backward button
backwardBtn.addEventListener('click', () => {
    if (musicCards.length > 0 && audioFiles.length > 0) {
        currentSongIndex = (currentSongIndex - 1 + Math.min(musicCards.length, audioFiles.length)) % Math.min(musicCards.length, audioFiles.length);
        musicCards[currentSongIndex].click();
    }
});

// Shuffle button
shuffleBtn.addEventListener('click', function() {
    let icon = this.querySelector('i');
    if (icon.style.color === 'rgb(30, 215, 96)') {
        icon.style.color = '#b3b3b3';
    } else {
        icon.style.color = '#1ed760';
    }
});

// Repeat button
repeatBtn.addEventListener('click', function() {
    let icon = this.querySelector('i');
    if (icon.style.color === 'rgb(30, 215, 96)') {
        icon.style.color = '#b3b3b3';
        audio.loop = false;
    } else {
        icon.style.color = '#1ed760';
        audio.loop = true;
    }
});
