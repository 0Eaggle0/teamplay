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

const data = loadData();
const cards = document.querySelectorAll('.game');
const chips = document.querySelectorAll('.filters .chip');
const searchForm = document.querySelector('.search');
const empty = document.querySelector('.empty');
let type = 'all';

function showGames() {
    const query = searchForm.elements.query.value.trim().toLowerCase();
    let count = 0;
    cards.forEach(function (card) {
        const fitsType = type === 'all' || card.dataset.type === type;
        const fitsQuery = card.textContent.toLowerCase().includes(query);
        if (fitsType && fitsQuery) {
            card.classList.remove('hide');
            count = count + 1;
        } else {
            card.classList.add('hide');
        }
    });
    if (count === 0) {
        empty.classList.remove('hide');
    } else {
        empty.classList.add('hide');
    }
}

chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
        chips.forEach(function (other) {
            other.classList.remove('active');
        });
        chip.classList.add('active');
        type = chip.dataset.type;
        showGames();
    });
});

searchForm.elements.query.addEventListener('input', showGames);
searchForm.addEventListener('submit', function (event) {
    event.preventDefault();
    showGames();
});

function showChosen() {
    cards.forEach(function (card) {
        const button = card.querySelector('.choose-button');
        if (card.querySelector('h2').textContent === data.game) {
            button.classList.add('chosen');
            button.textContent = 'Выбрано ✓';
        } else {
            button.classList.remove('chosen');
            button.textContent = 'Моя дисциплина';
        }
    });
}

showChosen();

cards.forEach(function (card) {
    card.querySelector('.choose-button').addEventListener('click', function () {
        data.game = card.querySelector('h2').textContent;
        saveData(data);
        showChosen();
    });
});
