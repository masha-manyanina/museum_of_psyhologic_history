// Quiz data
const quizQuestions = [
    {
        question: 'Кто автор труда «Рефлексы головного мозга»?',
        options: ['И. П. Павлов', 'И. М. Сеченов', 'В. М. Бехтерев', 'Г. И. Челпанов'],
        correct: 1
    },
    {
        question: 'В каком году был основан Психологический институт в Москве?',
        options: ['1904', '1912', '1885', '1917'],
        correct: 1
    },
    {
        question: 'Кто получил Нобелевскую премию в 1904 году?',
        options: ['И. М. Сеченов', 'В. М. Бехтерев', 'И. П. Павлов', 'А. Ф. Лазурский'],
        correct: 2
    },
    {
        question: 'Что открыл И. М. Сеченов?',
        options: ['Условные рефлексы', 'Центральное торможение', 'Типологию личностей', 'Психологический институт'],
        correct: 1
    },
    {
        question: 'Кто разработал метод естественного эксперимента?',
        options: ['Г. И. Челпанов', 'И. П. Павлов', 'А. Ф. Лазурский', 'В. М. Бехтерев'],
        correct: 2
    }
];

let quizAnswers = {};

// Initialize quiz
function initQuiz() {
    const container = document.getElementById('quiz-container');
    
    quizQuestions.forEach((q, qIdx) => {
        const questionDiv = document.createElement('div');
        questionDiv.className = 'bg-white p-8';
        
        let optionsHTML = '';
        q.options.forEach((option, oIdx) => {
            optionsHTML += `
                <button class="quiz-btn" 
                        onclick="handleQuizAnswer(${qIdx}, ${oIdx})" 
                        data-question="${qIdx}" 
                        data-option="${oIdx}">
                    ${option}
                </button>
            `;
        });
        
        questionDiv.innerHTML = `
            <h3 class="font-bold text-lg mb-4">${qIdx + 1}. ${q.question}</h3>
            <div class="space-y-2">
                ${optionsHTML}
            </div>
        `;
        
        container.appendChild(questionDiv);
    });
}

// Handle quiz answer
function handleQuizAnswer(questionIdx, optionIdx) {
    if (quizAnswers[questionIdx] !== undefined) return;
    
    quizAnswers[questionIdx] = optionIdx;
    
    const buttons = document.querySelectorAll(`[data-question="${questionIdx}"]`);
    const correctIdx = quizQuestions[questionIdx].correct;
    
    buttons.forEach((btn, idx) => {
        btn.disabled = true;
        
        if (idx === correctIdx) {
            btn.classList.add('correct');
            btn.innerHTML += ' <span class="float-right font-bold">✓</span>';
        } else if (idx === optionIdx && idx !== correctIdx) {
            btn.classList.add('incorrect');
            btn.innerHTML += ' <span class="float-right font-bold">✗</span>';
        } else {
            btn.style.opacity = '0.5';
        }
    });
    
    if (Object.keys(quizAnswers).length === quizQuestions.length) {
        showQuizResult();
    }
}

// Show quiz result
function showQuizResult() {
    let score = 0;
    quizQuestions.forEach((q, idx) => {
        if (quizAnswers[idx] === q.correct) score++;
    });
    
    const resultDiv = document.getElementById('quiz-result');
    const resultText = document.getElementById('result-text');
    const resultMessage = document.getElementById('result-message');
    
    resultText.textContent = `Ваш результат: ${score} из ${quizQuestions.length}`;
    
    if (score === 5) {
        resultMessage.textContent = 'Отлично! Вы настоящий эксперт!';
    } else if (score >= 3) {
        resultMessage.textContent = 'Хороший результат!';
    } else {
        resultMessage.textContent = 'Стоит ещё почитать материал';
    }
    
    resultDiv.classList.remove('hidden');
    resultDiv.classList.add('animate-fadeIn');
}

// Toggle origin card
function toggleOrigin(index) {
    const cards = document.querySelectorAll('.origin-card');
    const card = cards[index];
    
    if (card.classList.contains('active')) {
        card.classList.remove('active');
    } else {
        cards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');
    }
}

// Toggle timeline
function toggleTimeline(index) {
    const items = document.querySelectorAll('.timeline-item');
    const item = items[index];
    
    if (item.classList.contains('active')) {
        item.classList.remove('active');
    } else {
        items.forEach(i => i.classList.remove('active'));
        item.classList.add('active');
    }
}

// Toggle school
function toggleSchool(index) {
    const cards = document.querySelectorAll('.school-card');
    const card = cards[index];
    
    if (card.classList.contains('active')) {
        card.classList.remove('active');
    } else {
        cards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');
    }
}

// Toggle legacy
function toggleLegacy(index) {
    const cards = document.querySelectorAll('.legacy-card');
    const card = cards[index];
    
    card.classList.toggle('active');
}

// Smooth scroll
function scrollToSection(id) {
    const element = document.getElementById(id);
    if (element) {
        const offsetTop = element.offsetTop - 80;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

// Update active nav
function updateActiveNav() {
    const sections = ['home', 'origins', 'timeline', 'scientists', 'schools', 'legacy', 'quiz'];
    const scrollPosition = window.scrollY + 100;
    
    sections.forEach(section => {
        const element = document.getElementById(section);
        if (element) {
            const offsetTop = element.offsetTop;
            const offsetHeight = element.offsetHeight;
            
            if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
                document.querySelectorAll('.nav-btn').forEach(btn => {
                    btn.classList.remove('active');
                });
                
                const activeBtn = document.querySelector(`[onclick="scrollToSection('${section}')"]`);
                if (activeBtn) {
                    activeBtn.classList.add('active');
                }
            }
        }
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    initQuiz();
    window.addEventListener('scroll', updateActiveNav);
    updateActiveNav();
});