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
const profileForm = document.querySelector('.profile-form');
const levels = document.querySelectorAll('.level');
const avatar = document.querySelector('.avatar');
const myGame = document.querySelector('.my-game');
const formError = profileForm.querySelector('.error');
const formSuccess = profileForm.querySelector('.success');
let level = 'Новичок';

function showLevel() {
    levels.forEach(function (button) {
        if (button.dataset.level === level) {
            button.classList.add('active');
        } else {
            button.classList.remove('active');
        }
    });
}

levels.forEach(function (button) {
    button.addEventListener('click', function () {
        level = button.dataset.level;
        showLevel();
    });
});

function showProfile() {
    if (data.game) {
        myGame.textContent = data.game;
    }
    if (data.profile === null) {
        return;
    }
    profileForm.elements.nickname.value = data.profile.nickname;
    profileForm.elements.role.value = data.profile.role;
    profileForm.elements.schedule.value = data.profile.schedule;
    level = data.profile.level;
    showLevel();
    avatar.textContent = data.profile.nickname[0].toUpperCase();
}

showProfile();

profileForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const nickname = profileForm.elements.nickname.value.trim();
    const role = profileForm.elements.role.value.trim();
    const schedule = profileForm.elements.schedule.value.trim();
    formSuccess.classList.add('hide');

    if (nickname === '' || role === '') {
        formError.classList.remove('hide');
        return;
    }

    formError.classList.add('hide');
    data.profile = { nickname: nickname, role: role, level: level, schedule: schedule };
    saveData(data);
    showProfile();
    formSuccess.classList.remove('hide');
});
