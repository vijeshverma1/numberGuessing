console.log('welcome to spotify');
    // variables initialise
    let audioElement=new Audio('songs/10mp3.mp3')
    let songIndex=0;
    let masterPlay=document.getElementById('masterPlay')
    let myProgressBar=document.getElementById('myProgressBar')
    let songItem= Array.from(document.getElementsByClassName("songItem"))
    let songs=[
        { songName:"Alone-Alan Walker",filePath:"songs/1.mp3",coverPath:"covers/1.jpg.jpg"},
        { songName:"Gaddi kaali-Jassi Gill", filePath:"songs/2.mp3",coverPath:"covers/2.jpg.jpg"},
        { songName:"Love Me-Ellie Goulding" , filePath:"songs/3.mp3",coverPath:"covers/3.jpg.jpg"},
        { songName:"Broken angel-arash", filePath:"songs/4.mp3",coverPath:"covers/4.jpg.jpg"},
        { songName:"Together-shubh", filePath:"songs/5.mp3",coverPath:"covers/5.jpg.jpg"},
        { songName:"Kaun hou-Tiger", filePath:"songs/6.mp3",coverPath:"covers/6.jpg.jpg"},
        { songName:"Dewaane-Navaan shandhu", filePath:"songs/7.mp3.mp3",coverPath:"covers/7.jpg.jpg"},
        { songName:"Balenci-Shubh", filePath:"songs/8.mp3",coverPath:"covers/8.jpg.jpg"},
        { songName:"First Love-Garry shandhu", filePath:"songs/9.mp3.mp3",coverPath:"covers/9.jpg.jpg"},
        { songName:"Let me love you",filePath:"songs/10.mp3",coverPath:"covers/10.jpg"},
    ]
    songItem.forEach((Element,i)=>{
        if (songs[i]) {
        Element.getElementsByTagName("img")[0].src=songs[i].coverPath
        Element.getElementsByClassName("songName")[0].innerText=songs[i].songName;
        }
    })
    
     
    // Handle play and pause click buttuons
      masterPlay.addEventListener('click',()=>{
        if (audioElement.paused || audioElement.currentTime<=0) {
            audioElement.play();
            masterPlay.classList.remove('fa-circle-play')
            masterPlay.classList.add('fa-circle-pause')
        }else{
            audioElement.pause();
             masterPlay.classList.remove('fa-circle-pause')
            masterPlay.classList.add('fa-circle-play')
        }
      })
    // Listion to events
    audioElement.addEventListener('timeupdate',()=>{
        // console.log('timeupdate');
        // update seekBar
        progress= parseInt((audioElement.currentTime/audioElement.duration)*100);
        // console.log(progress);
        myProgressBar.value=progress;    
    })
    myProgressBar.addEventListener('change',()=>{
        audioElement.currentTime=myProgressBar.value*audioElement.duration/100;
    })

    const makeAllPlays=()=>{
        document.querySelectorAll('.songItemPlay').forEach((Element)=>{
            Element.classList.remove('fa-circle-pause')
            Element.classList.add('fa-circle-play')
        })
    }

    document.querySelectorAll('.songItemPlay').forEach((Element)=>{
        Element.addEventListener('click',(e)=>{
            makeAllPlays();
            songIndex= parseInt(e.target.id)
            e.target.classList.remove('fa-circle-play')
            e.target.classList.add('fa-circle-pause')
            audioElement.src=`songs/${songIndex}.mp3`
            audioElement.currentTime=0;
            audioElement.play();
            masterPlay.classList.remove('fa-circle-play')
            masterPlay.classList.add('fa-circle-pause')
        })
    })
    document.getElementById('next').addEventListener('click',()=>{
        if(songIndex>=10){
            songIndex=0
        }else{
        songIndex += 1;
    }
        audioElement.src=`songs/${songIndex}.mp3`
        audioElement.currentTime=0;
        audioElement.play();
        masterPlay.classList.remove('fa-circle-play')
        masterPlay.classList.add('fa-circle-pause')
    })
    document.getElementById('previous').addEventListener('click',()=>{
        if(songIndex<=0){
            songIndex=0
        }else{
        songIndex -= 1;
    }
        audioElement.src=`songs/${songIndex}.mp3`
        audioElement.currentTime=0;
        audioElement.play();
        masterPlay.classList.remove('fa-circle-play')
        masterPlay.classList.add('fa-circle-pause')
    })