const selectEl = document.getElementById('genres');
const searchBtn = document.getElementById('playBtn');
const form = document.getElementById('genreForm');
const moviePoster = document.getElementById('moviePoster');
const movieText = document.getElementById('movieText');
const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');
const buttons = document.getElementById('likeOrDislikeBtns');


const xhr = new XMLHttpRequest();
const readToken = 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjYWQxZWU5M2U5MjkyZTQ5ZmZmMDEyZTRmZjU0ZTc3MiIsIm5iZiI6MTc3MDA1MDY3MS43MSwic3ViIjoiNjk4MGQ0NmZkYzE2MjE5MWFkOGMzYmM1Iiwic2NvcGVzIjpbImFwaV9yZWFkIl0sInZlcnNpb24iOjF9.LYcsTOcpRm177lzinh5TvFWGeSTG4HX0qLgxaUzvZsQ';
const apiKey = 'cad1ee93e9292e49fff012e4ff54e772';
const base_url =  "http://image.tmdb.org/t/p/";

xhr.open(
  "GET",
  `https://api.themoviedb.org/3/genre/movie/list?api_key=${apiKey}`
);

xhr.send();

xhr.addEventListener('load' , function(){
    let = data = JSON.parse(xhr.responseText);
    // console.log(data);
    renderData(data);
})


function renderData(data){
    // console.log(data.genres);
    data.genres.forEach((e) => {
        const opt = document.createElement('option');
        opt.textContent = e.name;
        opt.value = e.id;
        selectEl.appendChild(opt);
    });
}

const req2 = new XMLHttpRequest();


searchBtn.addEventListener('click' , ()=>{
    const id = selectEl.value;
    req2.open(
        "GET",
        `https://api.themoviedb.org/3/discover/movie?with_genres=${id}&api_key=${apiKey}`
        );
    req2.send();
})


req2.addEventListener('load', ()=>{
    const result = JSON.parse(req2.responseText).results;
    renderMovie(result);
})

function renderMovie(result, num = 0){
    moviePoster.innerHTML = '';
    movieText.textContent = '';
    const img = document.createElement('img');
    img.src = `${base_url}w500${result[num].poster_path}`;
    moviePoster.appendChild(img);
    
    const movieName = document.createElement('h3');
    const movieInfo = document.createElement('p');

    movieName.textContent = result[num].original_title;
    movieInfo.textContent = result[num].overview;

    movieText.appendChild(movieName);
    movieText.appendChild(movieInfo);

    buttons.hidden = false
    prevBtn.hidden = true

}
let tempNum = 0;
nextBtn.addEventListener('click' , ()=>{
    const result = JSON.parse(req2.responseText).results;
    tempNum++;
    renderMovie(result, tempNum);
    prevBtn.hidden = false;
})

prevBtn.addEventListener('click' , ()=>{
    const result = JSON.parse(req2.responseText).results;
    tempNum--;
    renderMovie(result, tempNum);

    if(tempNum === 0){
        prevBtn.hidden = true;
    }else{
        prevBtn.hidden = false;
    }
})