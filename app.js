// Навигация между экранами
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

function showMain() {
    showScreen('main-screen');
}

function showTopics() {
    showScreen('topics-screen');
}

function showProfile() {
    showScreen('profile-screen');
    loadUserData();
}

// Выбор темы (пока просто показывает сообщение)
function selectTopic(topicId) {
    const topics = {
        'europe': 'Европа',
        'asia': 'Азия',
        'america': 'Америка',
        'africa': 'Африка',
        'oceania': 'Океания',
        'mixed': 'Смешанная'
    };
    
    alert(`Вы выбрали тему: ${topics[topicId]}\nИгра будет добавлена позже!`);
    // Здесь будет переход к игре
}

// Работа с личным кабинетом
const API_URL = 'http://localhost:5000/api';

// Сохранение профиля
async function saveProfile() {
    const username = document.getElementById('username').value.trim();
    const email = document.getElementById('email').value.trim();
    const messageDiv = document.getElementById('profile-message');

    if (!username || !email) {
        showMessage('Заполните все поля', 'error');
        return;
    }

    if (!validateEmail(email)) {
        showMessage('Введите корректный email', 'error');
        return;
    }

    try {
        const response = await fetch(`${API_URL}/profile`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                username: username,
                email: email
            })
        });

        const data = await response.json();

        if (response.ok) {
            showMessage('Данные успешно сохранены!', 'success');
            // Сохраняем локально для быстрого доступа
            localStorage.setItem('username', username);
            localStorage.setItem('email', email);
        } else {
            showMessage(data.error || 'Ошибка при сохранении данных', 'error');
        }
    } catch (error) {
        console.error('Ошибка:', error);
        showMessage('Не удалось подключиться к серверу. Убедитесь, что Python сервер запущен.', 'error');
    }
}

// Загрузка данных пользователя
async function loadUserData() {
    const username = localStorage.getItem('username');
    const email = localStorage.getItem('email');

    if (username) {
        document.getElementById('username').value = username;
    }
    if (email) {
        document.getElementById('email').value = email;
    }

    // Пытаемся загрузить с сервера
    try {
        const response = await fetch(`${API_URL}/profile`);
        if (response.ok) {
            const data = await response.json();
            if (data.username) {
                document.getElementById('username').value = data.username;
                document.getElementById('email').value = data.email || '';
            }
        }
    } catch (error) {
        console.log('Сервер не доступен, используем локальные данные');
    }
}

// Загрузка статистики
async function loadStats() {
    try {
        const response = await fetch(`${API_URL}/stats`);
        const data = await response.json();

        if (response.ok) {
            document.getElementById('games-played').textContent = data.games_played || 0;
            document.getElementById('correct-answers').textContent = data.correct_answers || 0;
            document.getElementById('best-score').textContent = (data.best_score || 0) + '%';
            showMessage('Статистика загружена!', 'success');
        } else {
            showMessage('Не удалось загрузить статистику', 'error');
        }
    } catch (error) {
        console.error('Ошибка:', error);
        showMessage('Не удалось подключиться к серверу', 'error');
    }
}

// Вспомогательные функции
function showMessage(text, type) {
    const messageDiv = document.getElementById('profile-message');
    messageDiv.textContent = text;
    messageDiv.className = `message ${type}`;
    
    setTimeout(() => {
        messageDiv.classList.remove('success', 'error');
        messageDiv.style.display = 'none';
    }, 5000);
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    console.log('Квиз "Кругосветное путешествие" загружен!');
});

