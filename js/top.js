let data = []
let page = 1

const topRating = document.querySelector('.top__rating')
const pagination = document.querySelector('.movies__pagination')
const paginationNumbers = document.querySelectorAll(".movies__pagination-item")

const inputYear = document.querySelector (".filters__input.input-year")
const inputTitle = document.querySelector (".filters__input.input-title")

inputTitle.addEventListener('change', function(){
    const title = inputTitle.value.toLowerCase().trim()

    if (title){
    const filteredData = data.filter(film => film.title.toLowerCase().includes(title))

        if (filteredData.length == 0){
            topRating.innerHTML = "<p class = 'not-found'>Фильмы не найдены</p>"
            pagination.style.display = "none"
        }
        else{
            topRating.innerHTML = ""
            pagination.style.display = "none"

            filteredData.forEach(film => draw_card(film, data.indexOf(film) + 1))
        }
    }
    else{
        topRating.innerHTML = ""
        drow_page(page)
        pagination.style.display = "flex"
    }
})

inputYear.addEventListener('change', function(){
    const year = inputYear.value

    if (year){
    const filteredData = data.filter(film => film.year == year)

    if (filteredData.length == 0){
        topRating.innerHTML = "<p class = 'not-found'>Фильмы не найдены</p>"
        pagination.style.display = "none"
    }
    else{
        topRating.innerHTML = ""
        pagination.style.display = "none"

        filteredData.forEach(film => draw_card(film, data.indexOf(film) + 1))
    }
    }
    else{
        topRating.innerHTML = ""
        drow_page(page)
        pagination.style.display = "flex"
    }
})

pagination.addEventListener('click', function(event){
    if (event.target.classList.contains("item--prev")){
        if (page != 1){
            page--
            topRating.innerHTML = ""
            drow_page(page)

            paginationNumbers.forEach(item => {
                if (item.textContent == page){
                    item.classList.add("item--active")
                }
                else{
                    item.classList.remove("item--active")
                }
            });
        }
        
    }
    else if (event.target.classList.contains("item--next")){
        if (page != 3){
            page++
            topRating.innerHTML = ""
            drow_page(page)

            paginationNumbers.forEach(item => {
                if (item.textContent == page){
                    item.classList.add("item--active")
                }
                else{
                    item.classList.remove("item--active")
                }
            });
        }
        
    }
    else if (event.target.classList.contains("movies__pagination-item") && !event.target.classList.contains("item--active")){
        topRating.innerHTML = ""
        drow_page(event.target.textContent)
        page = +event.target.textContent

        paginationNumbers.forEach(item => {
            item.classList.remove("item--active")
        });
        event.target.classList.add("item--active")
    }
})


function drow_page(page, cards_per_page = 10) {
    start = cards_per_page * page - cards_per_page
    end = start + cards_per_page

    if (end > data.length) end = data.length

    for (let i = start; i < end; i++){
        draw_card(data[i], i + 1)
    }
}

function draw_card(film, place){
    let topClass = ""

    if (place <= 3) topClass = "grand-place"
    else if (place <= 10) topClass = "top-place"
    else if (place <= 20) topClass = "middle-place"
    else if (place <= 25) topClass = "bottom-place"

    let addStyle = ""
    if (place == 10) addStyle = "style = 'margin-right:28px'"

    topRating.innerHTML += `
    <div class="top__rating-card">
        <h2 class="top__rating-place ${topClass}" ${addStyle}>${place}</h2>
        <img class="top__rating-img" src="http://185.72.144.247:7757/${film.poster_URL}" alt="rating-img">
        <div class="top__rating-info">
            <h3 class="top__rating-title"><a class = "top__rating-link" href = "movie.html?id=${film.id}">${film.title}</a></h3>
            <p class="top__rating-desc">${film.desc}</p>
            <p class="top__rating-number">Рейтинг ${film.rating}</p>
        </div>
        <div class="top__rating-data">
            <div class="top__rating-data-item">
                <h4 class="data-item__title">Год выпуска</h4>
                <p class="data-item__text">${film.year}</p>
            </div>
            <div class="top__rating-data-item">
                <h4 class="data-item__title">Возраст</h4>
                <p class="data-item__text">${film.age_rating}+</p>
            </div>
            <div class="top__rating-data-item">
                <h4 class="data-item__title">Длительность</h4>
                <p class="data-item__text">${film.duration} мин.</p>
            </div>
        </div>
    </div>
    `
}

async function get_top() {
    try{
        const res = await fetch("http://185.72.144.247:7757/top25")

        if (!res.ok){
            throw new Error("Ошибка! " + res.status)
        }

        data = await res.json()
        drow_page(page)
    }
    catch(err){
        console.error(err)
    }
}

window.addEventListener('load', function(){
    get_top()
})