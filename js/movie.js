const similarCards = document.querySelector(".similar__cards")
let year = 0
let id = -1

function draw_card(film) {
    similarCards.innerHTML += `
    <div class="movies__card">
        <img class="movies__card-img" src= "http://185.72.144.247:7757${film.poster_URL}" alt="card-img">
        <h3 class="movies__card-title">${film.title}</h3>
        <div class="movies__card-wrapper">
            <p class="movies__card-data">${film.year} год</p>
            <p class="movies__card-data">Рейтинг: ${film.rating}</p>
        </div>
        <a class="movies__card-link" href="movie.html?id=${film.id}">Перейти</a>
    </div>
    `
}

async function get_similar() {
    try{
        const res = await fetch(`http://185.72.144.247:7757/films`)

        if (!res.ok){
            throw new Error("Ошибка! " + res.status)
        }

        const data = await res.json()

        const dataFiltered = data.filter(film => film.year == year && film.id != id)
        for (let i = 0; i < 4; i++){
            draw_card(dataFiltered[i])
        }
    }
    catch (err) {
        console.error(err)
    }
}

function draw_film(film){
    document.querySelector(".film__title").textContent = film.title

    document.querySelector(".film__img").src = `http://185.72.144.247:7757${film.poster_URL}`

    document.querySelector(".film__desr").textContent = film.desr

    for (let i = 0; i < film.genres.length - 1; i++){
        document.querySelector(".film__ganres").textContent += film.genres[i].name + " / "
    }
    document.querySelector(".film__ganres").textContent += film.genres[film.genres.length - 1].name

    document.querySelector(".film__data-number.year").textContent = film.year
    year = film.year

    document.querySelector(".film__data-number.age").textContent = film.age_rating + "+"
    document.querySelector(".film__data-number.rating").textContent = film.rating
    document.querySelector(".film__data-number.timing").textContent = film.duration + "мин."


    const stars = document.querySelectorAll(".film__rating svg")
    const ratingFloor = Math.floor(film.rating)
    const ratingPercent = Math.trunc((film.rating - ratingFloor) * 100) + 1

    for (let i = 0; i < ratingFloor; i++){
        stars[i].style.fill = "#0A84C2"
    }

    const gradient = `
        <linearGradient id = 'starGradient'>
            <stop offset = '${ratingPercent}%' stop-color = '#0A84C2'></stop>
            <stop offset = '${ratingPercent}%' stop-color = 'transparent'></stop>
        </linearGradient>
    `

    stars[ratingFloor].innerHTML += gradient
    stars[ratingFloor].style.fill = "url('#starGradient')"

    for (let i = 0; i < film.actors.length; i++){
        document.querySelector(".film__actors-list").innerHTML += `
        <li class="film__actors-item">${film.actors[i].name} ${film.actors[i].surname}</li>
        `
    }

    
}

async function get_film(id) {
    try{
        const res = await fetch(`http://185.72.144.247:7757/films/${id}`)

        if (!res.ok){
            throw new Error("Ошибка! " + res.status)
        }

        const data = await res.json()
        draw_film(data)
    }
    catch (err) {
        console.error(err)
    }
}

window.addEventListener('load', function() {
    const params = new URLSearchParams(window.location.search)
    id = params.get("id")
    get_film(id)
})

window.addEventListener('scroll', function(){
    const similar = document.querySelector(".similar")
    const position = similar.getBoundingClientRect()

    if (position.bottom >= 10){
        get_similar()
    }
}, {once : true})