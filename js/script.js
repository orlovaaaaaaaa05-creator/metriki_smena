document.addEventListener('DOMContentLoaded', () => {
    // Элементы DOM
    const subtitle = document.getElementById('subtitle');
    const ratingButtonsContainer = document.getElementById('ratingButtons');
    const progressBar = document.getElementById('progressBar');
    const surveyForm = document.getElementById('surveyForm');
    const submitBtn = document.getElementById('submitBtn');
    const loader = document.getElementById('loader');
    const formCard = document.getElementById('formCard');
    const successCard = document.getElementById('successCard');
    const memeImg = document.getElementById('memeImg');
    const typeSelector = document.getElementById('typeSelector');
    const mainForm = document.getElementById('mainForm');
    const questionText = document.getElementById('questionText');
    const restartBtn = document.getElementById('restartBtn');
    
    const badCommentGroup = document.getElementById('badCommentGroup');
    const commentBadInput = document.getElementById('commentBad');
    const commentGoodInput = document.getElementById('commentGood');

    let currentRating = 0;
    let selectedType = '';

    // Конфигурация типов опросов
    const typeConfig = {
        'soft': { 
            name: 'Soft Skills', 
            question: 'Оцени развитие мягких навыков',
            colors: { primary: '#FF5A0A', accent: '#826CFF' }
        },
        'hard': { 
            name: 'Hard Skills', 
            question: 'Оцени развитие технических навыков',
            colors: { primary: '#0066FF', accent: '#00D4FF' }
        },
        'creative': { 
            name: 'Творчество', 
            question: 'Оцени творческую часть',
            colors: { primary: '#FF0066', accent: '#FF66B2' }
        },
        'nps': { 
            name: 'NPS', 
            question: 'Порекомендуешь ли нас друзьям?',
            colors: { primary: '#9C27B0', accent: '#E040FB' }
        }
    };

    // Массив мемов
    const memes = [
        'images/meme1.jpg',
        'images/meme2.jpg',
        'images/meme3.jpg',
        'images/meme4.jpg',
        'images/meme5.jpg',
        'images/meme6.jpg',
        'images/meme7.jpg',
        'images/meme8.jpg',
        'images/meme9.jpg',
        'images/meme10.jpg',
        'images/meme11.jpg',
        'images/meme12.jpg',
        'images/meme13.jpg',
        'images/meme14.jpg',
        'images/meme15.jpg',
        'images/meme16.jpg',
        'images/meme17.jpg',
        'images/meme18.jpg',
        'images/meme19.jpg',
        'images/meme20.jpg',
        'images/meme21.jpg',
        'images/meme22.jpg',
        'images/meme23.jpg',
        'images/meme24.jpg',
        'images/meme25.jpg',
        'images/meme26.jpg',
        'images/meme27.jpg',
        'images/meme28.jpg',
        'images/meme29.jpg',
        'images/meme30.jpg'
    ];

    // Инициализация
    subtitle.textContent = 'Выбери категорию и получи мем!';
    
    // Обработчики кнопок выбора типа
    const typeButtons = document.querySelectorAll('.type-btn');
    typeButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            selectedType = this.dataset.type;
            
            // Применяем тему
            applyTheme(selectedType);
            
            // Скрываем селектор, показываем форму
            typeSelector.style.display = 'none';
            mainForm.style.display = 'block';
            
            // Обновляем заголовок (БЕЗ эмодзи)
            const config = typeConfig[selectedType];
            questionText.textContent = config.question.toUpperCase();
            subtitle.textContent = `Оцени ${config.name.toLowerCase()} и получи мем!`;
            
            // Генерируем кнопки рейтинга
            generateRatingButtons();
        });
    });

    // Функция применения темы
    function applyTheme(type) {
        const colors = typeConfig[type].colors;
        const root = document.documentElement;
        root.style.setProperty('--primary', colors.primary);
        root.style.setProperty('--accent', colors.accent);
    }

    // Генерация кнопок рейтинга
    function generateRatingButtons() {
        ratingButtonsContainer.innerHTML = '';
        progressBar.style.width = '0%';
        currentRating = 0;
        
        const labels = ["Ужасно", "Плохо", "Нормально", "Хорошо", "Супер!"];
        
        for (let i = 1; i <= 5; i++) {
            const label = document.createElement('label');
            label.className = 'rating-btn';
            
            label.innerHTML = `
                <input type="radio" name="rating" value="${i}">
                <div class="circle">${i}</div>
                <div class="label">${labels[i-1]}</div>
            `;
            
            ratingButtonsContainer.appendChild(label);
        }

        const ratingInputs = document.querySelectorAll('input[name="rating"]');
        ratingInputs.forEach(input => {
            input.addEventListener('change', handleRatingChange);
        });
    }

    // Логика при изменении оценки
    function handleRatingChange(e) {
        currentRating = parseInt(e.target.value);
        progressBar.style.width = `${currentRating * 20}%`;

        if (currentRating < 5) {
            badCommentGroup.style.display = 'flex';
            commentBadInput.setAttribute('required', 'required');
        } else {
            badCommentGroup.style.display = 'none';
            commentBadInput.removeAttribute('required');
            commentBadInput.value = '';
        }
    }

    // Обработка отправки формы
    surveyForm.addEventListener('submit', function(e) {
        e.preventDefault();

        if (currentRating === 0) {
            alert('Пожалуйста, сначала поставь оценку уроку! ⭐');
            return;
        }

        if (currentRating < 5) {
            if (!commentBadInput.value.trim()) {
                alert('Пожалуйста, напиши, что тебе не понравилось, чтобы мы могли стать лучше!');
                commentBadInput.focus();
                commentBadInput.style.borderColor = 'var(--primary)';
                commentBadInput.style.boxShadow = '4px 4px 0 var(--primary)';
                setTimeout(() => {
                    commentBadInput.style.borderColor = '';
                    commentBadInput.style.boxShadow = '';
                }, 2000);
                return;
            }
        }

        startSubmission();
    });

    // Отправка данных на сервер через FormData
    function startSubmission() {
        submitBtn.style.display = 'none';
        loader.style.display = 'block';

        const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxGiUDd3-Tor-f6E6SvNGSOu4U5jBQ6pgDUD0xtG9ZvDU8Pq2AkCbggoUc32YxcZpAXXg/exec';

        // Собираем данные как FormData (надёжнее для Google Apps Script)
        const formData = new FormData();
        formData.append('type', selectedType);
        formData.append('name', document.getElementById('name').value);
        formData.append('city', document.getElementById('city').value);
        formData.append('rating', currentRating);
        formData.append('commentBad', currentRating < 5 ? commentBadInput.value.trim() : '');
        formData.append('commentGood', commentGoodInput.value.trim() || '');

        console.log('Отправка данных:', {
            type: selectedType,
            name: document.getElementById('name').value,
            city: document.getElementById('city').value,
            rating: currentRating,
            commentBad: currentRating < 5 ? commentBadInput.value.trim() : '',
            commentGood: commentGoodInput.value.trim() || ''
        });

        fetch(GOOGLE_SCRIPT_URL, {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            console.log('Ответ сервера:', data);
            
            loader.style.display = 'none';
            formCard.style.display = 'none';
            successCard.style.display = 'block';
            
            // Случайный мем
            const randomMeme = memes[Math.floor(Math.random() * memes.length)];
            memeImg.src = randomMeme;
            
            successCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
        })
        .catch(error => {
            console.error('Ошибка отправки:', error);
            alert('Что-то пошло не так. Попробуй ещё раз!');
            submitBtn.style.display = 'block';
            loader.style.display = 'none';
        });
    }
    
    // Кнопка "Ещё раз" — возврат к выбору типа
    restartBtn.addEventListener('click', function() {
        successCard.style.display = 'none';
        typeSelector.style.display = 'block';
        mainForm.style.display = 'none';
        
        surveyForm.reset();
        badCommentGroup.style.display = 'none';
        commentBadInput.removeAttribute('required');
        ratingButtonsContainer.innerHTML = '';
        progressBar.style.width = '0%';
        currentRating = 0;
        selectedType = '';
        
        // Возвращаем стандартные оранжевые цвета
        const root = document.documentElement;
        root.style.setProperty('--primary', '#FF5A0A');
        root.style.setProperty('--accent', '#826CFF');
        
        subtitle.textContent = 'Выбери категорию и получи мем!';
    });
});
