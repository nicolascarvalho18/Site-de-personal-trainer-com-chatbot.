
const chatbotToggle = document.getElementById('chatbot-toggle');
const chatbot = document.getElementById('chatbot');
const chatbotClose = document.getElementById('chatbot-close');
const chatbotMessages = document.getElementById('chatbot-messages');
const chatbotInput = document.getElementById('chatbot-input');
const chatbotSend = document.getElementById('chatbot-send');


chatbotToggle.addEventListener('click', () => {
    chatbot.style.display = 'flex';
    chatbotMessages.innerHTML += `<div class="bot-message">Olá! Sou o Nicolas AI 🤖. Como posso te ajudar hoje?</div>`;
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
});

chatbotClose.addEventListener('click', () => {
    chatbot.style.display = 'none';
});


function addMessage(message, sender = 'user') {
    const div = document.createElement('div');
    div.classList.add(sender === 'user' ? 'user-message' : 'bot-message');
    div.innerText = message;
    chatbotMessages.appendChild(div);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}


function getBotResponse(text) {
    text = text.toLowerCase();

    if(text.includes('iniciantes') || text.includes('primeiro treino')) {
        return "Sim! Meu protocolo é adaptado para iniciantes, com explicações passo a passo para aprender corretamente desde o primeiro dia.";
    }
    if(text.includes('equipamento') || text.includes('academia')) {
        return "Não é necessário equipamento específico. Podemos montar treinos usando halteres, barra ou apenas o peso do corpo.";
    }
    if(text.includes('alimentação') || text.includes('dieta')) {
        return "Eu não prescrevo dietas, mas forneço dicas de macronutrientes, sugestões de refeições e estratégias para resultados seguros.";
    }
    if(text.includes('lesão') || text.includes('machucado')) {
        return "Sim! Adaptamos os exercícios de acordo com suas limitações. Informe seu histórico de lesões para segurança total.";
    }
    if(text.includes('plano') || text.includes('preço')) {
        return "Tenho três protocolos: Start (30 dias), Evolution (90 dias) e Elite (180 dias). Todos incluem treino personalizado e suporte!";
    }
    if(text.includes('app') || text.includes('celular')) {
        return "O app funciona em Android e iOS e é 100% responsivo. Você pode acessar pelo celular, tablet ou navegador.";
    }
    if(text.includes('suporte')) {
        return "O suporte é feito pelo app e pelo chat. Estou sempre disponível para tirar dúvidas e corrigir a execução dos exercícios.";
    }

    
    return "Desculpe, não entendi sua dúvida. Pode reformular ou perguntar sobre treinos, planos ou alimentação.";
}


function sendMessage() {
    const userMessage = chatbotInput.value.trim();
    if(userMessage === '') return;

    addMessage(userMessage, 'user');
    chatbotInput.value = '';


    setTimeout(() => {
        const botReply = getBotResponse(userMessage);
        addMessage(botReply, 'bot');
    }, 800);
}


chatbotSend.addEventListener('click', sendMessage);


chatbotInput.addEventListener('keypress', (e) => {
    if(e.key === 'Enter') {
        sendMessage();
    }
});
