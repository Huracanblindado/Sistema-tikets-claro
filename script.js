let selectedDocType = '';
let inputValue = '';
let selectedPriority = null;
let ticketCount = 1;

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
}

function selectDoc(type) {
    selectedDocType = type;
    inputValue = '';
    document.getElementById('display-box').innerText = '';
    document.getElementById('input-title').innerText = `Ingrese su número de ${type}`;
    showScreen('screen-2');
}

function pressKey(char) {
    inputValue += char;
    document.getElementById('display-box').innerText = inputValue;
}

function clearAll() {
    inputValue = '';
    document.getElementById('display-box').innerText = '';
}

function backspace() {
    inputValue = inputValue.slice(0, -1);
    document.getElementById('display-box').innerText = inputValue;
}

function submitInput() {
    if (inputValue.trim() === '') {
        alert('Por favor ingrese un número válido.');
        return;
    }
    showScreen('screen-3');
}

function togglePriority(btn, priorityType) {
    document.querySelectorAll('.btn-icon').forEach(b => b.classList.remove('selected'));
    if (selectedPriority === priorityType) {
        selectedPriority = null;
    } else {
        btn.classList.add('selected');
        selectedPriority = priorityType;
    }
}

function finishTicket(serviceName) {
    const ticketCode = (selectedPriority ? 'P-' : 'A-') + String(ticketCount).padStart(3, '0');
    ticketCount++;

    document.getElementById('ticket-number').innerText = ticketCode;
    document.getElementById('ticket-info').innerText = 
        `Doc: ${selectedDocType} (${inputValue})\nServicio: ${serviceName}` + 
        (selectedPriority ? `\nPrioridad: ${selectedPriority}` : '');

    showScreen('screen-ticket');
}

function resetKiosk() {
    selectedDocType = '';
    inputValue = '';
    selectedPriority = null;
    document.querySelectorAll('.btn-icon').forEach(b => b.classList.remove('selected'));
    showScreen('screen-1');
}