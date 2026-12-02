const BASE_URL = "https://strapi.kitek-pg.ru"
const API_URL = `${BASE_URL}/api/movies-infos?populate=*`
const API_TOKEN =
    "a72266887556bcf96cec6c092bbc202a0a12f79de0f3dbe3db83dcc1f5ffc96a12ed82e9415d53e5f2c4380d0c4be871672b6928526106ead0d49c76d2beb9d930d983708a8e124cd5238e4a32bebff1d3df0afafac4a92e30fd63d8f0d805a78c4423587784eeb119994febd21fe35092c3ee55b7ff218b136b939a023ebd98"
const statusEl= document.querySelector("#status")
const cardsEl= document.querySelector("#cards")


const date = new Date(releaseDate)

const formattedDate = date.toLocaleDateString('ru-RU')
// "14.03.2024"


function createCard(item,date) {
    return `  <article class="card">
                    <img
                        class="card__image"
                        src="https://via.placeholder.com/300x200"
                        alt="Название" />
                    <div class="card__body">
                        <h2 class="card__title">${item.Name}</h2>
                        <p class="card__text">Короткое описание записи.</p>
                        <div class="card__footer">
                            <span class="card__price"> </span>
                            <p class="card__date">${date.formattedDate}</p>
                        
                            <span class="badge badge--yes">В наличии</span>
                        </div>
                    </div>
                </article>`
}


async function loadMoviesInfos() {

    
    
    try {
        statusEl.textContent = 'Загрузка...'
        
const res = await fetch(API_URL, {
            headers: {
            Authorization: `Bearer ${API_TOKEN}`
            },
        })
        if (!res.ok) {
            throw new Error(`Ошибка запроса:${res.status}`)
        }
        const data = await res.json()
        console.log(data)
        cardsEl.innerHTML = data.data.map(createCard).join("")
        statusEl.textContent = ""
    }
             catch (error) {
                console.error(error)
                statusEl.textContent = `Не удалось загрузить данные: ${error.message} `
                statusEl.classList.add('status--error')
    }
}

loadMoviesInfos()