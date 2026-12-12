const BASE_URL = "https://strapi.kitek-pg.ru"
const API_URL = `${BASE_URL}/api/movies-infos?populate=*`
const API_TOKEN =
    "a72266887556bcf96cec6c092bbc202a0a12f79de0f3dbe3db83dcc1f5ffc96a12ed82e9415d53e5f2c4380d0c4be871672b6928526106ead0d49c76d2beb9d930d983708a8e124cd5238e4a32bebff1d3df0afafac4a92e30fd63d8f0d805a78c4423587784eeb119994febd21fe35092c3ee55b7ff218b136b939a023ebd98"
const statusEl = document.querySelector("#status");
const cardsEl = document.querySelector("#cards");


function createMovieCard(item) {
 
    const date = new Date(item.releaseDate);
    const formattedDate = date.toLocaleDateString('ru-RU');
    

    const badgeClass = item.isWatched ? 'badge--yes' : 'badge--no';
    const badgeText = item.isWatched ? 'Просмотрено' : 'Не просмотрено';

    return `
    <article class="card">
      <img class="card__image" src="${item.Photo}">
          
        <div class="card__body">
            <h2 class="card__title">${item.Name}</h2>
            <p class="card__text"><strong>Режиссёр:</strong> ${item.Director}</p>
            <p class="card__text">${item.Description}</p>
            <div class="card__footer">
                <p class="card__date">${formattedDate}</p>
                <span class="badge ${badgeClass}">${badgeText}</span>
            </div>
        </div>
    </article>`;
}

// Функция загрузки данных о фильмах
async function loadMoviesInfo() {
    try {
        statusEl.textContent = 'Загрузка...';
        statusEl.classList.remove('status--error'); 
        
        const res = await fetch(API_URL, {
            headers: {
                Authorization: `Bearer ${API_TOKEN}`
            },
        });
        
        if (!res.ok) {
            throw new Error(`Ошибка запроса: ${res.status}`);
        }
        
        const data = await res.json();
        console.log(data);
        
     
        if (data && Array.isArray(data.data)) {
            cardsEl.innerHTML = data.data.map(createMovieCard).join("");
            statusEl.textContent = ""; 
        } else {
            throw new Error("Неверный формат полученных данных");
        }
        
    } catch (error) {
        console.error(error);
        statusEl.textContent = `Не удалось загрузить данные: ${error.message}`;
        statusEl.classList.add('status--error');
    }
}


loadMoviesInfo();