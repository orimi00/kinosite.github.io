const moviesCards = document.querySelector(".movies__cards")
let data = []

const numbers = document.querySelectorAll(".movies__pagination-item")

numbers[0].addEventListener("click", function(){

    if (!this.classList.contains("item--active")) {
        moviesCards.innerHTML = ""
        for (let i = 0; i < 20; i++) {
            draw_card(data[i])
        }
    
        numbers.forEach(n => {
            n.classList.remove("item--active")
        })

        this.classList.add("item--active")
    }   
})

numbers[1].addEventListener("click", function(){

    if (!this.classList.contains("item--active")) {
        moviesCards.innerHTML = ""
        for (let i = 20; i < 40; i++) {
            draw_card(data[i])
        }
    
        numbers.forEach(n => {
            n.classList.remove("item--active")
        })

        this.classList.add("item--active")
    }   
})

numbers[2].addEventListener("click", function(){

    if (!this.classList.contains("item--active")) {
        moviesCards.innerHTML = ""
        for (let i = 40; i < 60; i++) {
            draw_card(data[i])
        }
    
        numbers.forEach(n => {
            n.classList.remove("item--active")
        })

        this.classList.add("item--active")
    }   
})

numbers[3].addEventListener("click", function(){

    if (!this.classList.contains("item--active")) {
        moviesCards.innerHTML = ""
        for (let i = 60; i < 80; i++) {
            draw_card(data[i])
        }
    
        numbers.forEach(n => {
            n.classList.remove("item--active")
        })

        this.classList.add("item--active")
    }   
})

numbers[4].addEventListener("click", function(){

    if (!this.classList.contains("item--active")) {
        moviesCards.innerHTML = ""
        for (let i = 80; i < 100; i++) {
            draw_card(data[i])
        }
    
        numbers.forEach(n => {
            n.classList.remove("item--active")
        })

        this.classList.add("item--active")
    }   
})

function draw_card(film) {
    moviesCards.innerHTML += `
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

async function get_films() {
    try{
        res = await fetch("http://185.72.144.247:7757/films")

        if (!res.ok){
            throw new Error("Ошибка!" + res.status)
        }

        data = await res.json()

        for (let i = 0; i < 20; i++){
            draw_card(data[i])
        }
    }
    catch(err){
        console.error(err)
    }
}

window.addEventListener("load", function() {

    get_films()
})