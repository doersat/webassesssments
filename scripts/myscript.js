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
    { id: 't1', title: 'Bohemian Rhapsody', artist: 'Queen', poster: 'data:image/jpeg;base64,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' },
    { id: 't2', title: 'Blinding Lights', artist: 'The Weeknd', poster: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiHcy_0l0iJEr9v7kqah11L4Y7aNmaxkLzV9Lxk-i27g&s=10' },
    { id: 't3', title: 'Smells Like Teen Spirit', artist: 'Nirvana', poster: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcST827YC9hTCwGl8bbddCq9yz1m6xYSbhoJCOFPUQCI8Q&s' },
    { id: 't4', title: 'Imagine', artist: 'John Lennon', poster: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLQRvwrIub73EzvrhIWpUAYp0zR-yjwZAEFN9joRA6Bg&s=10' },
    { id: 't5', title: 'Get Lucky', artist: 'Daft Punk', poster: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTP_yDvUQ6-RrEoS28jxgKKqXBcjMwiLdXFPSkzXnvx-Q&s=10' },
    { id: 't6', title: 'Stairway to Heaven', artist: 'Led Zeppelin', poster: 'https://www.google.com/imgres?q=Stairway%20to%20Heaven%20%D0%BE%D0%B1%D0%BB%D0%BE%D0%B6%D0%BA%D0%B0&imgurl=https%3A%2F%2Fi.discogs.com%2FLQqdj3F4b55ca0okWtyb0cBsZkPbE-AUO3M405KSNi0%2Frs%3Afit%2Fg%3Asm%2Fq%3A90%2Fh%3A600%2Fw%3A598%2FczM6Ly9kaXNjb2dz%2FLWRhdGFiYXNlLWlt%2FYWdlcy9SLTI3MTA2%2FNjItMTI5NzYyNjQ4%2FNS5qcGVn.jpeg&imgrefurl=https%3A%2F%2Fwww.discogs.com%2Frelease%2F2710662-Led-Zeppelin-Stairway-To-Heaven%3Fsrsltid%3DAY6E9630DFMuJDvt60lJIqcxaBwFUQ-8ffK89NULaiVqlDzm5r4JvxfI&docid=jfPWI66KobBV6M&tbnid=uri-pCxdoaWI5M&vet=12ahUKEwievue8u-GYAxV_JBAIHfqNK8MQnPAOegQILBAA..i&w=598&h=600&hcb=2&ved=2ahUKEwievue8u-GYAxV_JBAIHfqNK8MQnPAOegQILBAA' },
    { id: 't7', title: 'Billie Jean', artist: 'Michael Jackson', poster: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREOvp4jNJ_VYzOpwx7EJJeP1OW1qf8JIR-Owv7qPzvKw&s=10' },
    { id: 't8', title: 'Take Five', artist: 'Dave Brubeck', poster: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBwREzIDazPtqS6PUaGHUHlUF_mRGof5CYgID-ZLbMpQ&s=10' },
    { id: 't9', title: 'Hotel California', artist: 'Eagles', poster: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlmdVWOaO46E8iWMh_1lULaAr9bzTHn26GXyYAt985NA&s=10' },
    { id: 't10', title: 'Sweet Child O Mine', artist: 'Guns N Roses', poster: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_DR2IPtKMFw2Di-gNMMtuT2CGdd7gxY-oifM5qNFUfw&s=10' },
    { id: 't11', title: 'Like a Rolling Stone', artist: 'Bob Dylan', poster: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMOz_Ps7KB8ZurNNLCZ-NSuLvFeyM__C6HB4RzoAOP-w&s=10' },
    { id: 't12', title: 'Purple Rain', artist: 'Prince', poster: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9pUBuUEUHnM9_tsljbThyYhR1ROpJiTxTSHbpzvWSfw&s=10' }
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
