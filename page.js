const searchBtn = document.getElementById('searchBtn');
const searchInput = document.getElementById('searchInput');
const results = document.getElementById('results');
const typeSelect = document.getElementById('typeSelect');
const watchlistDiv = document.getElementById("watchlist");

let list = JSON.parse(localStorage.getItem("watchlistData")) || [];

searchBtn.addEventListener('click', searchAnime);

// For search anime

function searchAnime() {
    const query = searchInput.value;
    const type = typeSelect.value;

    fetch(`https://api.jikan.moe/v4/${type}?q=${query}`)
        .then(res => res.json())
        .then(data => {
            console.log(data)
            results.innerHTML = '';
            data.data.forEach(item => {
                const div = document.createElement('div');
                div.className = 'item';
                div.innerHTML = `
                <img src="${item.images.jpg.image_url}" width="200"><br>
                ${item.title} - Score: ${item.score}
                <br>
                <button onclick="openDetails(${item.mal_id}, '${type}')">Details</button>
                <button onclick="addWatchlist(${item.mal_id}, '${item.title}', '${item.images.jpg.image_url}')">Add</button>`;
                results.appendChild(div);
            });
        });
}

// Click detail

function openDetails(id, type){
    localStorage.setItem('selectedId', id);
    localStorage.setItem('selectedType', type);
    window.location = 'detail.html';
}

// Add anime into watchlist

function addWatchlist(id,title,img){
    if(!list.find(a=>a.id===id)){
        list.push({ id, title, image: img, watched: [], reviews: [] });
        saveList();
        renderList();
        alert('Successfully added to watchlist!');
    } else {
        alert('This anime is already in your watchlist!');
    }
}


function saveList(){
    localStorage.setItem("watchlistData", JSON.stringify(list));
}

// Display all watchlist

function renderList(){
    if(!watchlistDiv) return;
    watchlistDiv.innerHTML = "";

    list.forEach(a=>{
        const div = document.createElement('div');
        div.className = 'item';
        div.innerHTML = `
        <img src="${a.image}" width="120"><br>
        <b>${a.title}</b><br>
        Watched: ${a.watched.join(', ')}<br>
        Reviews: ${a.reviews.map(r=>r.text + '('+r.rating+')').join(', ')}<br>`;
        watchlistDiv.appendChild(div);
    });
}


renderList();
