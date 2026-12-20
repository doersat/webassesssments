// ===== БАЗА ФИЛЬМОВ =====
var MOVIES = [
    { id: 'm1', title: 'Начало', genre: 'Фантастика', poster: 'https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_.jpg' },
    { id: 'm2', title: 'Интерстеллар', genre: 'Космос', poster: 'https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDktN2IxOS00OGEyLWFmMjktY2FiMmZkNWIyODZiXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_.jpg' },
    { id: 'm3', title: 'Матрица', genre: 'Фантастика', poster: 'https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_.jpg' },
    { id: 'm4', title: 'Бойцовский клуб', genre: 'Драма', poster: 'https://m.media-amazon.com/images/M/MV5BNDIzNDU0YzEtYzE5Ni00ZjlkLTk5ZjgtNjM3NWE4YzA3Nzk3XkEyXkFqcGdeQXVyMjUzOTY1NTc@._V1_.jpg' },
    { id: 'm5', title: 'Тёмный рыцарь', genre: 'Экшен', poster: 'https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_.jpg' },
    { id: 'm6', title: 'Побег из Шоушенка', genre: 'Драма', poster: 'https://m.media-amazon.com/images/M/MV5BMDFkYTc0MGEtZmNhMC00ZDIzLWFmNTEtODM1ZmRlYWMwMWFmXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_.jpg' },
    { id: 'm7', title: 'Волк с Уолл-стрит', genre: 'Комедия', poster: 'https://m.media-amazon.com/images/M/MV5BMjIxMjgxNTk0MF5BMl5BanBnXkFtZTgwNjIyOTg2MDE@._V1_.jpg' },
    { id: 'm8', title: 'Оппенгеймер', genre: 'Драма', poster: 'https://m.media-amazon.com/images/M/MV5BMDBmYTZjNjUtN2M1MS00MTQ2LTk2ODgtNzc2M2QyZGE5NTVjXkEyXkFqcGdeQXVyNzAwMjU2MTY@._V1_.jpg' },
    { id: 'm9', title: 'Дюна', genre: 'Фантастика', poster: 'https://m.media-amazon.com/images/M/MV5BN2FjNmEyNWMtYzM0ZS00NjIyLTg5YzYtYThlMGVjNzE1OGViXkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_.jpg' },
    { id: 'm10', title: 'Джокер', genre: 'Драма', poster: 'https://m.media-amazon.com/images/M/MV5BNGVjNWI4ZGUtNzE0MS00YTJmLWE0ZDctN2ZiYTk2YmI3NTYyXkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_.jpg' },
    { id: 'm11', title: 'Аватар', genre: 'Фантастика', poster: 'https://m.media-amazon.com/images/M/MV5BZDA0OGQxNTItMDZkMC00N2UyLTg3MzMtYTJmNjg3Nzk5MzRiXkEyXkFqcGdeQXVyMjUzOTY1NTc@._V1_.jpg' },
    { id: 'm12', title: 'Титаник', genre: 'Драма', poster: 'https://m.media-amazon.com/images/M/MV5BMDdmZGU3NDQtY2E5My00ZTliLWIzOTUtMTY4ZGI1YjdiNjk3XkEyXkFqcGdeQXVyNTA4NzY1MzY@._V1_.jpg' }
];

// ===== БАЗА МУЗЫКИ =====
var MUSIC = [
    { id: 't1', title: 'Bohemian Rhapsody', artist: 'Queen', poster: 'https://i.scdn.co/image/ab67616d0000b273ce4f1737bc8a646c8c4bd25a' },
    { id: 't2', title: 'Blinding Lights', artist: 'The Weeknd', poster: 'https://i.scdn.co/image/ab67616d0000b2738863bc11d2aa12b54f5aeb36' },
    { id: 't3', title: 'Smells Like Teen Spirit', artist: 'Nirvana', poster: 'https://i.scdn.co/image/ab67616d0000b2732c28289b9c9f6e8e4e8e8e8e' },
    { id: 't4', title: 'Imagine', artist: 'John Lennon', poster: 'https://i.scdn.co/image/ab67616d0000b273e3e3e3e3e3e3e3e3e3e3e3e3' },
    { id: 't5', title: 'Get Lucky', artist: 'Daft Punk', poster: 'https://i.scdn.co/image/ab67616d0000b2734f4f4f4f4f4f4f4f4f4f4f4f' },
    { id: 't6', title: 'Stairway to Heaven', artist: 'Led Zeppelin', poster: 'https://i.scdn.co/image/ab67616d0000b2735a5a5a5a5a5a5a5a5a5a5a5a' },
    { id: 't7', title: 'Billie Jean', artist: 'Michael Jackson', poster: 'https://i.scdn.co/image/ab67616d0000b2736b6b6b6b6b6b6b6b6b6b6b6b' },
    { id: 't8', title: 'Take Five', artist: 'Dave Brubeck', poster: 'https://i.scdn.co/image/ab67616d0000b2737c7c7c7c7c7c7c7c7c7c7c7c' },
    { id: 't9', title: 'Hotel California', artist: 'Eagles', poster: 'https://i.scdn.co/image/ab67616d0000b2738d8d8d8d8d8d8d8d8d8d8d8d' },
    { id: 't10', title: 'Sweet Child O Mine', artist: 'Guns N Roses', poster: 'https://i.scdn.co/image/ab67616d0000b2739e9e9e9e9e9e9e9e9e9e9e9e' },
    { id: 't11', title: 'Like a Rolling Stone', artist: 'Bob Dylan', poster: 'https://i.scdn.co/image/ab67616d0000b273afafafafafafafafafafafafaf' },
    { id: 't12', title: 'Purple Rain', artist: 'Prince', poster: 'https://i.scdn.co/image/ab67616d0000b273b0b0b0b0b0b0b0b0b0b0b0b0' }
];

// ===== ДЕМО-ПОЛЬЗОВАТЕЛИ =====
function createDemoUsers() {
    var now = Date.now();
    return {
        users: {
            luna: { id: 'luna', nick: 'Luna', avatar: '', status: 'смотрю космос', about: 'киноман', quote: 'to infinity', online: true, friends: ['max', 'kira'], ratings: {
                'm2': { score: 5, opinion: 'шедевр', review: 'Лучший фильм о космосе. Плакала в конце.', time: now - 10000 },
                'm1': { score: 4, opinion: 'сложно', review: 'Нужно пересматривать, чтобы понять.', time: now - 20000 },
                't2': { score: 5, opinion: 'качает', review: '', time: now - 5000 }
            }},
            max: { id: 'max', nick: 'Max', avatar: '', status: 'слушаю rock', about: '', quote: '', online: false, friends: ['luna'], ratings: {
                'm4': { score: 5, opinion: 'база', review: 'Первое правило бойцовского клуба...', time: now - 30000 },
                't1': { score: 4, opinion: 'классика', review: '', time: now - 15000 }
            }},
            kira: { id: 'kira', nick: 'Kira', avatar: '', status: '', about: '', quote: '', online: true, friends: ['luna', 'max'], ratings: {
                'm5': { score: 3, opinion: 'норм', review: 'Слишком мрачный для меня.', time: now - 40000 },
                't4': { score: 5, opinion: 'душа', review: 'Слушаю когда грустно.', time: now - 8000 },
                'm3': { score: 4, opinion: 'культовый', review: '', time: now - 25000 }
            }}
        },
        currentUserId: null
    };
}

// ===== ЗАГРУЗКА/СОХРАНЕНИЕ =====
function loadDB() {
    var data = localStorage.getItem('socialDB');
    if (data) return JSON.parse(data);
    var fresh = createDemoUsers();
    localStorage.setItem('socialDB', JSON.stringify(fresh));
    return fresh;
}
function saveDB() { localStorage.setItem('socialDB', JSON.stringify(db)); }

var db = loadDB();
function getCurrentUser() { return db.users[db.currentUserId]; }

// ===== ЭКРАНЫ =====
var authScreen = document.getElementById('auth-screen');
var dashScreen = document.getElementById('dashboard-screen');
function showDashboard() { authScreen.classList.remove('active'); dashScreen.classList.add('active'); renderAll(); }
function showAuth() { dashScreen.classList.remove('active'); authScreen.classList.add('active'); }

if (db.currentUserId && db.users[db.currentUserId]) showDashboard(); else showAuth();

// ===== АВТОРИЗАЦИЯ =====
var btnLogin = document.getElementById('btn-login');
var btnReg = document.getElementById('btn-reg');
var inputNick = document.getElementById('input-nick');
var inputEmail = document.getElementById('input-email');
var btnAction = document.getElementById('btn-action');

btnLogin.onclick = function() {
    btnLogin.classList.add('active'); btnReg.classList.remove('active');
    inputNick.placeholder = 'Ник'; inputEmail.classList.add('hidden'); btnAction.innerText = 'Войти';
};
btnReg.onclick = function() {
    btnReg.classList.add('active'); btnLogin.classList.remove('active');
    inputNick.placeholder = 'Придумай ник'; inputEmail.classList.remove('hidden'); btnAction.innerText = 'Создать';
};
btnAction.onclick = function() {
    var nick = inputNick.value.trim();
    if (!nick) { alert('Введи ник!'); return; }
    var foundUser = null;
    for (var key in db.users) {
        if (db.users[key].nick.toLowerCase() === nick.toLowerCase()) { foundUser = db.users[key]; break; }
    }
    if (foundUser) {
        db.currentUserId = foundUser.id;
    } else {
        var newId = 'user_' + Date.now();
        db.users[newId] = { id: newId, nick: nick, avatar: '', status: '', about: '', quote: '', online: true, friends: ['luna', 'kira'], ratings: {} };
        db.currentUserId = newId;
    }
    saveDB(); showDashboard();
};

// ===== МОДАЛКА ОТЗЫВА =====
var modalOverlay = document.getElementById('review-modal');
var modalTitle = document.getElementById('modal-title');
var modalSubtitle = document.getElementById('modal-subtitle');
var modalStars = document.getElementById('modal-stars');
var modalOpinion = document.getElementById('modal-opinion');
var modalReview = document.getElementById('modal-review');
var currentReviewItemId = null;
var currentReviewItemType = null;
var modalTempScore = 0;

function openReviewModal(itemId, itemType) {
    currentReviewItemId = itemId;
    currentReviewItemType = itemType;

    var item = findItemById(itemId);
    if (!item) return;

    modalTitle.innerText = item.title;
    modalSubtitle.innerText = item.type === 'movie' ? item.genre : item.artist;

    var user = getCurrentUser();
    var rating = user.ratings[itemId] || {};
    modalTempScore = rating.score || 0;
    modalOpinion.value = rating.opinion || '';
    modalReview.value = rating.review || '';

    renderModalStars();
    modalOverlay.classList.add('active');
}

function renderModalStars() {
    var html = '';
    for (var i = 1; i <= 5; i++) {
        var filled = i <= modalTempScore ? 'filled' : '';
        html += '<span class="star ' + filled + '" onclick="setModalScore(' + i + ')">★</span>';
    }
    modalStars.innerHTML = html;
}

window.setModalScore = function(score) {
    modalTempScore = score;
    renderModalStars();
};

function closeReviewModal() {
    modalOverlay.classList.remove('active');
    currentReviewItemId = null;
    currentReviewItemType = null;
}

document.getElementById('btn-modal-close').onclick = closeReviewModal;
document.getElementById('btn-cancel-review').onclick = closeReviewModal;

document.getElementById('btn-save-review').onclick = function() {
    if (!currentReviewItemId) return;
    var user = getCurrentUser();
    user.ratings[currentReviewItemId] = {
        score: modalTempScore,
        opinion: modalOpinion.value.trim(),
        review: modalReview.value.trim(),
        time: Date.now()
    };
    saveDB();
    renderAll();
    closeReviewModal();
};

document.getElementById('btn-delete-review').onclick = function() {
    if (!currentReviewItemId) return;
    var user = getCurrentUser();
    delete user.ratings[currentReviewItemId];
    saveDB();
    renderAll();
    closeReviewModal();
};

// Закрытие по клику на фон
modalOverlay.onclick = function(e) {
    if (e.target === modalOverlay) closeReviewModal();
};

// ===== РЕНДЕР ВСЕГО =====
function renderAll() {
    var user = getCurrentUser();
    document.getElementById('sidebar-nick').innerText = '@' + user.nick;
    document.getElementById('sidebar-status').innerText = user.status || '';
    var avatarEl = document.getElementById('sidebar-avatar');
    avatarEl.style.backgroundImage = user.avatar ? 'url(' + user.avatar + ')' : '';
    document.getElementById('online-status').className = 'online-indicator ' + (user.online ? 'online' : 'offline');

    var movieCount = 0, musicCount = 0;
    for (var itemId in user.ratings) {
        if (itemId[0] === 'm') movieCount++; else if (itemId[0] === 't') musicCount++;
    }
    document.getElementById('count-friends').innerText = user.friends.length;
    document.getElementById('count-movies').innerText = movieCount;
    document.getElementById('count-music').innerText = musicCount;

    renderMoviesGrid();
    renderMusicGrid();
    renderFriends();
    renderFeed();
    fillProfileForm();
}

// ===== ФИЛЬМЫ =====
function renderMoviesGrid() {
    var user = getCurrentUser();
    var html = '';
    for (var i = 0; i < MOVIES.length; i++) {
        var movie = MOVIES[i];
        var rating = user.ratings[movie.id];
        var score = rating ? rating.score : 0;
        var hasReview = rating && (rating.review || rating.opinion);

        html += '<div class="media-card">';
        html += '<div class="media-poster poster-movie" style="background-image: url(' + movie.poster + ')"></div>';
        html += '<div class="media-info"><div class="media-title">' + movie.title + '</div>';
        html += '<div class="media-genre">' + movie.genre + '</div>';
        html += createStars(movie.id, score);
        if (rating && rating.opinion) {
            html += '<div class="opinion-text">«' + rating.opinion + '»</div>';
        }
        html += '<button class="review-badge" onclick="openReviewModal(\'' + movie.id + '\', \'movie\')">' + (hasReview ? 'Изменить отзыв' : 'Написать отзыв') + '</button>';
        html += '</div></div>';
    }
    document.getElementById('movies-grid').innerHTML = html;
}

// ===== МУЗЫКА =====
function renderMusicGrid() {
    var user = getCurrentUser();
    var html = '';
    for (var i = 0; i < MUSIC.length; i++) {
        var track = MUSIC[i];
        var rating = user.ratings[track.id];
        var score = rating ? rating.score : 0;
        var hasReview = rating && (rating.review || rating.opinion);

        html += '<div class="media-card">';
        html += '<div class="media-poster poster-music" style="background-image: url(' + track.poster + ')"></div>';
        html += '<div class="media-info"><div class="media-title">' + track.title + '</div>';
        html += '<div class="media-genre">' + track.artist + '</div>';
        html += createStars(track.id, score);
        if (rating && rating.opinion) {
            html += '<div class="opinion-text">«' + rating.opinion + '»</div>';
        }
        html += '<button class="review-badge" onclick="openReviewModal(\'' + track.id + '\', \'music\')">' + (hasReview ? 'Изменить отзыв' : 'Написать отзыв') + '</button>';
        html += '</div></div>';
    }
    document.getElementById('music-grid').innerHTML = html;
}

// ===== ЗВЁЗДЫ НА КАРТОЧКЕ (только для отображения, клик открывает модалку) =====
function createStars(itemId, currentScore) {
    var html = '<div class="stars">';
    for (var i = 1; i <= 5; i++) {
        var filled = i <= currentScore ? 'filled' : '';
        html += '<span class="star ' + filled + '" onclick="openReviewModal(\'' + itemId + '\')">★</span>';
    }
    return html + '</div>';
}

// ===== ДРУЗЬЯ =====
function renderFriends() {
    var user = getCurrentUser();
    var container = document.getElementById('friends-list');
    if (user.friends.length === 0) { container.innerHTML = '<div class="empty">Друзей пока нет. Добавь по нику!</div>'; return; }
    var html = '';
    for (var i = 0; i < user.friends.length; i++) {
        var friend = db.users[user.friends[i]];
        if (!friend) continue;
        var dot = friend.online ? '🟢' : '⚪';
        html += '<div class="friend-row"><span>@' + friend.nick + ' ' + dot + '</span>';
        html += '<button class="del" onclick="removeFriend(\'' + friend.id + '\')">✕</button></div>';
    }
    container.innerHTML = html;
}
window.removeFriend = function(friendId) {
    var user = getCurrentUser();
    user.friends = user.friends.filter(function(id) { return id !== friendId; });
    saveDB(); renderAll();
};
document.getElementById('btn-add-friend').onclick = function() {
    var input = document.getElementById('friend-input');
    var nick = input.value.trim();
    if (!nick) return;
    var user = getCurrentUser();
    var found = null;
    for (var key in db.users) { if (db.users[key].nick.toLowerCase() === nick.toLowerCase()) { found = db.users[key]; break; } }
    if (!found) { alert('Не найден. Попробуй: Luna, Max, Kira'); return; }
    if (found.id === user.id) { alert('Это же ты!'); return; }
    if (user.friends.indexOf(found.id) !== -1) { alert('Уже в друзьях'); return; }
    user.friends.push(found.id);
    saveDB(); renderAll(); input.value = '';
};


// ===== ЛЕНТА (карточки с постерами) =====
function renderFeed() {
    var user = getCurrentUser();
    var events = [];

    // Собираем оценки всех друзей
    for (var i = 0; i < user.friends.length; i++) {
        var friend = db.users[user.friends[i]];
        if (!friend) continue;
        for (var itemId in friend.ratings) {
            var info = findItemById(itemId);
            if (!info) continue;
            var r = friend.ratings[itemId];
            events.push({
                nick: friend.nick,
                itemId: itemId,
                title: info.title,
                type: info.type,
                genre: info.genre || '',
                artist: info.artist || '',
                poster: info.poster,
                score: r.score,
                opinion: r.opinion || '',
                review: r.review || '',
                time: r.time
            });
        }
    }

    // Новые сверху
    events.sort(function(a, b) { return b.time - a.time; });

    var container = document.getElementById('feed-list');
    if (events.length === 0) {
        container.innerHTML = '<div class="empty">Друзья ещё ничего не оценили.</div>';
        return;
    }

    var html = '';
    for (var e = 0; e < events.length; e++) {
        var ev = events[e];

        var stars = '';
        for (var s = 1; s <= 5; s++) stars += s <= ev.score ? '★' : '☆';

        var typeLabel = ev.type === 'movie' ? 'ФИЛЬМ' : 'ТРЕК';
        var badgeClass = ev.type === 'movie' ? 'b-movie' : 'b-music';
        var posterClass = ev.type === 'movie' ? 'p-movie' : 'p-music';
        var cardClass = ev.type === 'movie' ? 'type-movie' : 'type-music';
        var metaText = ev.type === 'movie' ? ev.genre : ev.artist;
        var timeText = formatTime(ev.time);

        html += '<div class="feed-card ' + cardClass + '" onclick="openReviewModal(\'' + ev.itemId + '\')">';
        html += '<div class="feed-poster ' + posterClass + '" style="background-image: url(' + ev.poster + ')"></div>';
        html += '<div class="feed-body">';
        html += '<div class="feed-head">';
        html += '<span class="feed-user">@' + ev.nick + '</span>';
        html += '<span class="feed-badge ' + badgeClass + '">' + typeLabel + '</span>';
        html += '</div>';
        html += '<div class="feed-title">' + ev.title + '</div>';
        html += '<div class="feed-meta">' + metaText + '</div>';
        html += '<div class="feed-stars">' + stars + '</div>';
        if (ev.opinion) html += '<div class="feed-opinion">«' + ev.opinion + '»</div>';
        if (ev.review) html += '<div class="feed-review">' + ev.review + '</div>';
        html += '<div class="feed-time">' + timeText + '</div>';
        html += '</div></div>';
    }

    container.innerHTML = html;
}

// ===== ПОИСК ЭЛЕМЕНТА (возвращает и постер тоже) =====
function findItemById(itemId) {
    for (var i = 0; i < MOVIES.length; i++) {
        if (MOVIES[i].id === itemId) {
            return {
                title: MOVIES[i].title,
                genre: MOVIES[i].genre,
                poster: MOVIES[i].poster,
                type: 'movie'
            };
        }
    }
    for (var j = 0; j < MUSIC.length; j++) {
        if (MUSIC[j].id === itemId) {
            return {
                title: MUSIC[j].title,
                artist: MUSIC[j].artist,
                poster: MUSIC[j].poster,
                type: 'music'
            };
        }
    }
    return null;
}

// ===== КРАСИВОЕ ВРЕМЯ =====
function formatTime(ts) {
    var diff = Date.now() - ts;
    var min = Math.floor(diff / 60000);
    if (min < 1) return 'только что';
    if (min < 60) return min + ' мин назад';
    var hours = Math.floor(min / 60);
    if (hours < 24) return hours + ' ч назад';
    var days = Math.floor(hours / 24);
    return days + ' дн назад';
}

// ===== ПРОФИЛЬ =====
function fillProfileForm() {
    var user = getCurrentUser();
    document.getElementById('edit-nick').value = user.nick;
    document.getElementById('edit-avatar').value = user.avatar;
    document.getElementById('edit-status').value = user.status;
    document.getElementById('edit-about').value = user.about;
    document.getElementById('edit-quote').value = user.quote;
}
document.getElementById('btn-save-profile').onclick = function() {
    var user = getCurrentUser();
    user.nick = document.getElementById('edit-nick').value.trim() || user.nick;
    user.avatar = document.getElementById('edit-avatar').value.trim();
    user.status = document.getElementById('edit-status').value.trim();
    user.about = document.getElementById('edit-about').value.trim();
    user.quote = document.getElementById('edit-quote').value.trim();
    saveDB(); renderAll(); alert('Сохранено!');
};
document.getElementById('btn-online').onclick = function() {
    var user = getCurrentUser();
    user.online = !user.online;
    saveDB(); renderAll();
};

// ===== ВКЛАДКИ =====
var navBtns = document.querySelectorAll('.nav-btn');
var tabs = document.querySelectorAll('.tab-content');
navBtns.forEach(function(btn) {
    btn.addEventListener('click', function() {
        var tabName = this.getAttribute('data-tab');
        navBtns.forEach(function(b) { b.classList.remove('active'); });
        tabs.forEach(function(t) { t.classList.remove('active'); });
        this.classList.add('active');
        document.getElementById('tab-' + tabName).classList.add('active');
    });
});
document.getElementById('btn-edit-profile').onclick = function() {
    navBtns.forEach(function(b) { b.classList.remove('active'); });
    tabs.forEach(function(t) { t.classList.remove('active'); });
    document.querySelector('[data-tab="profile"]').classList.add('active');
    document.getElementById('tab-profile').classList.add('active');
};