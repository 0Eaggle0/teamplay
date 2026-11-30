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
const requestList = document.querySelector('.request-list');
const requestSearch = document.querySelector('.request-search');
const requestCount = document.querySelector('.request-count');
const tabs = document.querySelectorAll('.tabs .chip');
let filter = 'all';

function createRequest(request) {
    const card = document.createElement('article');
    card.classList.add('card', 'request');

    const meta = document.createElement('p');
    meta.classList.add('muted');
    meta.textContent = request.game + ' · ' + request.author;
    const title = document.createElement('h2');
    title.textContent = request.title;
    const text = document.createElement('p');
    text.textContent = request.text;

    const bottom = document.createElement('div');
    bottom.classList.add('request-bottom');
    const role = document.createElement('p');
    role.classList.add('tag');
    role.textContent = 'Ищем: ' + request.role;
    bottom.append(role);

    if (request.author === myName()) {
        const mine = document.createElement('p');
        mine.classList.add('muted');
        mine.textContent = 'Твоя заявка';
        bottom.append(mine);
    } else {
        const button = document.createElement('button');
        button.classList.add('button', 'reply-button');
        button.type = 'button';
        if (data.replies.includes(request.id)) {
            button.classList.add('replied');
            button.textContent = 'Отменить отклик';
        } else {
            button.textContent = 'Откликнуться';
        }
        button.addEventListener('click', function () {
            if (data.replies.includes(request.id)) {
                data.replies = data.replies.filter(function (id) {
                    return id !== request.id;
                });
            } else {
                data.replies.push(request.id);
            }
            saveData(data);
            showRequests();
        });
        bottom.append(button);
    }

    card.append(meta, title, text, bottom);
    return card;
}

function showRequests() {
    const query = requestSearch.value.trim().toLowerCase();
    let count = 0;
    requestList.textContent = '';

    data.requests.forEach(function (request) {
        const mine = request.author === myName() || data.replies.includes(request.id);
        const words = (request.title + ' ' + request.game + ' ' + request.role + ' ' + request.author).toLowerCase();
        if (filter === 'mine' && !mine) {
            return;
        }
        if (!words.includes(query)) {
            return;
        }
        requestList.append(createRequest(request));
        count = count + 1;
    });

    requestCount.textContent = 'Заявок: ' + count;
    if (count === 0) {
        const empty = document.createElement('p');
        empty.classList.add('empty');
        empty.textContent = 'Заявок нет. Измени фильтры или создай свою заявку.';
        requestList.append(empty);
    }
}

showRequests();

tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
        tabs.forEach(function (other) {
            other.classList.remove('active');
        });
        tab.classList.add('active');
        filter = tab.dataset.filter;
        showRequests();
    });
});

requestSearch.addEventListener('input', showRequests);

const requestModal = document.querySelector('.request-modal');
const requestForm = document.querySelector('.request-form');

document.querySelector('.open-request').addEventListener('click', function () {
    requestForm.reset();
    requestForm.querySelector('.error').classList.add('hide');
    requestModal.showModal();
});

requestForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const title = requestForm.elements.title.value.trim();
    const game = requestForm.elements.game.value.trim();
    const role = requestForm.elements.role.value.trim();
    const text = requestForm.elements.text.value.trim();

    if (title === '' || game === '' || role === '' || text === '') {
        requestForm.querySelector('.error').classList.remove('hide');
        return;
    }

    data.requests.push({ id: 'request-' + Date.now(), game: game, title: title, author: myName(), role: role, text: text });
    saveData(data);
    showRequests();
    requestModal.close();
});
