// --- NAVEGAÇÃO ENTRE TELAS ---
function hideAllSteps() {
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => card.classList.add('hidden'));
    cards.forEach(card => card.classList.remove('active'));
}

function goTo(stepId) {
    hideAllSteps();
    const target = document.getElementById(stepId);
    target.classList.remove('hidden');
    target.classList.add('active');
}

// --- FUNCIONALIDADE 1: SAIR RÁPIDO ---
document.getElementById('btn-emergency').addEventListener('click', () => {
    // Substitui o histórico para evitar que o agressor use o botão "Voltar"
    window.location.replace("https://www.google.com");
});

// --- FUNCIONALIDADE 2: MODO CAMUFLAGEM ---
const mainApp = document.getElementById('main-app');
const camuflagemView = document.getElementById('camuflagem-view');

document.getElementById('btn-camuflagem').addEventListener('click', () => {
    mainApp.classList.add('hidden');
    camuflagemView.classList.remove('hidden');
    document.title = "Receitas de Bolo"; // Muda o título da aba
});

// Clique duplo na tela falsa para voltar ao app real
camuflagemView.addEventListener('dblclick', () => {
    camuflagemView.classList.add('hidden');
    mainApp.classList.remove('hidden');
    document.title = "Acolhimento Seguro";
});

// --- FUNCIONALIDADE 3: BOTÃO SOS COM GEOLOCALIZAÇÃO ---
document.getElementById('btn-sos').addEventListener('click', () => {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const lat = position.coords.latitude;
                const lng = position.coords.longitude;
                const mapLink = `https://www.google.com/maps?q=${lat},${lng}`;
                const mensagem = encodeURIComponent(`🚨 Preciso de ajuda urgente! Estou em perigo. Minha localização exata é: ${mapLink}`);
                
                // Abre o WhatsApp com a mensagem e localização prontas
                // Como é um protótipo, colocamos o número da polícia (190) simbolicamente.
                window.open(`https://wa.me/190?text=${mensagem}`, '_blank');
            },
            (error) => {
                alert("Não foi possível acessar a localização. O WhatsApp será aberto sem o mapa. Por favor, detalhe onde você está.");
                window.open(`https://wa.me/190?text=Preciso de ajuda urgente!`, '_blank');
            }
        );
    } else {
        alert("Geolocalização não suportada. Ligue para 190 imediatamente.");
    }
});

// --- FUNCIONALIDADE 4: TERMÔMETRO DA VIOLÊNCIA ---
const questions = [
    "Ele controla o seu dinheiro, documentos ou te proíbe de trabalhar?",
    "Ele te afasta de seus amigos e familiares, controlando com quem você fala?",
    "Ele já te ameaçou, xingou ou humilhou na frente de outras pessoas?",
    "Após um episódio de agressão, ele pede desculpas, promete mudar, mas faz de novo?"
];

let currentQuestionIndex = 0;
let violenceScore = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    violenceScore = 0;
    updateQuestion();
    goTo('step-quiz');
}

function updateQuestion() {
    document.getElementById('quiz-progress').textContent = `Pergunta ${currentQuestionIndex + 1} de ${questions.length}`;
    document.getElementById('quiz-question').textContent = questions[currentQuestionIndex];
}

function answerQuiz(value) {
    violenceScore += value; // value é 1 para "Sim" e 0 para "Não"
    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        updateQuestion();
    } else {
        showQuizResult();
    }
}

function showQuizResult() {
    const feedbackBox = document.getElementById('quiz-feedback');
    if (violenceScore > 0) {
        feedbackBox.innerHTML = `Você respondeu SIM a ${violenceScore} pergunta(s). <br><br>Isso indica que você pode estar vivendo um ciclo de violência abusiva. A violência não é apenas física. Recomendamos fortemente que você agende um atendimento sigiloso conosco.`;
    } else {
        feedbackBox.innerHTML = "Suas respostas não indicam um ciclo de abuso característico nas perguntas feitas. Porém, se você se sente desconfortável ou ameaçada de alguma forma, nossa equipe está pronta para te ouvir.";
        feedbackBox.style.color = "#2e7d32";
        feedbackBox.style.borderLeftColor = "#2e7d32";
        feedbackBox.style.backgroundColor = "#e8f5e9";
    }
    goTo('step-quiz-result');
}

// --- AGENDAMENTO E OFICINAS ---
const serviceNameDisplay = document.getElementById('service-name');

function selectService(service) {
    serviceNameDisplay.textContent = service; 
    goTo('step-schedule');
}

function enroll(workshopName) {
    // Simula a inscrição na oficina
    document.getElementById('success-title').textContent = "Inscrição Confirmada!";
    document.getElementById('success-msg').textContent = `Sua vaga para a ${workshopName} foi reservada. Entraremos em contato com mais detalhes.`;
    goTo('step-success');
}

document.getElementById('form-schedule').addEventListener('submit', (e) => {
    e.preventDefault(); 
    document.getElementById('success-title').textContent = "Agendamento Confirmado!";
    document.getElementById('success-msg').textContent = "Seu pedido de acolhimento foi registrado com segurança. Uma voluntária entrará em contato.";
    goTo('step-success');
    document.getElementById('form-schedule').reset(); 
});