const burger = document.querySelector('.burger');
const menu = document.querySelector('.menu');

burger.addEventListener('click', function () {
    menu.classList.toggle('open');
});

const demoData = {
    profile: null,
    game: '',
    requests: [
        { id: 'cs-team', game: 'Counter-Strike 2', title: 'North Side', author: 'Alex_Shadow', role: 'Снайпер', text: 'Ищем пятого игрока для Premier. Тренируемся по будням после 19:00.' },
        { id: 'dota-team', game: 'Dota 2', title: 'Midnight Stack', author: 'LunaCore', role: 'Саппорт', text: 'Играем рейтинг пятёркой и разбираем матчи вместе.' },
        { id: 'valorant-team', game: 'Valorant', title: 'Pixel Division', author: 'NeonFox', role: 'Контроллер', text: 'Нужен игрок для вечерних скримов. Обсуждаем карты перед тренировкой.' },
        { id: 'hack-team', game: 'Хакатон AI Battle', title: 'CodeCrafters', author: 'CodeMira', role: 'ML-разработчик', text: 'Собираем прототип для хакатона. Уже есть дизайнер и фронтендер.' },
        { id: 'rpg-team', game: 'Cyberpunk & RPG Co-op', title: 'Ночной кооператив', author: 'DungeonMaster_G', role: 'Игрок', text: 'Ищем компанию для прохождения кооперативных RPG на выходных.' },
        { id: 'jam-team', game: 'GameJam Indie', title: 'Tiny Worlds', author: 'PixelFox', role: '2D-художник', text: 'Делаем короткую игру для джема. Нужны персонажи и окружение.' }
    ],
    replies: [],
    reviews: [
        { player: 'Alex_Shadow', author: 'NeonFox', game: 'Counter-Strike 2', rating: 5, text: 'Собрал команду вовремя и помог разобрать ошибки после игры.' },
        { player: 'CodeMira', author: 'PixelFox', game: 'Хакатон AI Battle', rating: 5, text: 'Понятно объясняла решения и заранее предупредила о сложностях.' },
        { player: 'LunaCore', author: 'Alex_Shadow', game: 'Dota 2', rating: 4, text: 'Хорошая коммуникация. На следующей тренировке стоит разобрать выбор героев.' }
    ]
};

function loadData() {
    const saved = localStorage.getItem('teamplay');
    if (saved === null) {
        return JSON.parse(JSON.stringify(demoData));
    }
    try {
        return JSON.parse(saved);
    } catch {
        return JSON.parse(JSON.stringify(demoData));
    }
}

function saveData(data) {
    localStorage.setItem('teamplay', JSON.stringify(data));
}

function myName() {
    if (data.profile) {
        return data.profile.nickname;
    }
    return 'Гость';
}

document.querySelectorAll('.close-modal').forEach(function (button) {
    button.addEventListener('click', function () {
        button.closest('dialog').close();
    });
});

const data = loadData();
const reviewList = document.querySelector('.review-list');
const chips = document.querySelectorAll('.filters .chip');
let filterRating = 'all';

function createReview(review) {
    const card = document.createElement('article');
    card.classList.add('card', 'review');

    const meta = document.createElement('p');
    meta.classList.add('muted');
    meta.textContent = review.game + ' · отзыв от ' + review.author;
    const player = document.createElement('h2');
    player.textContent = review.player;
    const rating = document.createElement('p');
    rating.classList.add('tag');
    rating.textContent = review.rating + ' / 5';
    const text = document.createElement('p');
    text.textContent = review.text;

    card.append(meta, player, rating, text);
    return card;
}

function showReviews() {
    let count = 0;
    reviewList.textContent = '';

    data.reviews.forEach(function (review) {
        if (filterRating === 'all' || review.rating === Number(filterRating)) {
            reviewList.append(createReview(review));
            count = count + 1;
        }
    });

    if (count === 0) {
        const empty = document.createElement('p');
        empty.classList.add('empty');
        empty.textContent = 'Отзывов с такой оценкой пока нет.';
        reviewList.append(empty);
    }
}

showReviews();

chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
        chips.forEach(function (other) {
            other.classList.remove('active');
        });
        chip.classList.add('active');
        filterRating = chip.dataset.rating;
        showReviews();
    });
});

function showStats() {
    const count = data.reviews.length;
    let sum = 0;
    let positive = 0;

    data.reviews.forEach(function (review) {
        sum = sum + review.rating;
        if (review.rating >= 4) {
            positive = positive + 1;
        }
    });

    document.querySelector('.stat-count').textContent = count;
    if (count === 0) {
        document.querySelector('.stat-average').textContent = '—';
        document.querySelector('.stat-positive').textContent = '—';
        return;
    }
    document.querySelector('.stat-average').textContent = Math.round(sum / count * 10) / 10 + ' / 5';
    document.querySelector('.stat-positive').textContent = Math.round(positive / count * 100) + '%';
}

showStats();

const reviewModal = document.querySelector('.review-modal');
const reviewForm = document.querySelector('.review-form');

document.querySelector('.open-review').addEventListener('click', function () {
    reviewForm.reset();
    reviewForm.querySelector('.error').classList.add('hide');
    reviewModal.showModal();
});

reviewForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const player = reviewForm.elements.player.value.trim();
    const game = reviewForm.elements.game.value.trim();
    const rating = Number(reviewForm.elements.rating.value);
    const text = reviewForm.elements.text.value.trim();

    if (player === '' || game === '' || text === '' || rating < 1 || rating > 5) {
        reviewForm.querySelector('.error').classList.remove('hide');
        return;
    }

    data.reviews.push({ player: player, author: myName(), game: game, rating: Math.round(rating), text: text });
    saveData(data);
    showReviews();
    showStats();
    reviewModal.close();
});
