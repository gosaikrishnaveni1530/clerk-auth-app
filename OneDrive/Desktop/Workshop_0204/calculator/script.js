let display = '';
let isScientificMode = false;
let history = [];

const resultInput = document.getElementById('result');
const historyInput = document.getElementById('history');

function appendToDisplay(value) {
    resultInput.value += value;
}

function clearAll() {
    resultInput.value = '';
    historyInput.value = '';
    display = '';
}

function clearEntry() {
    resultInput.value = resultInput.value.slice(0, -1);
}

function calculate() {
    try {
        // Replace display operators with JS equivalents
        let expression = resultInput.value
            .replace(/×/g, '*')
            .replace(/÷/g, '/')
            .replace(/%/g, '/100');
        
        // Check for division by zero
        if (/\d\/0($|\D)/.test(expression)) {
            resultInput.value = 'Cannot divide by zero';
            historyInput.value = '';
            return;
        }
        
        let result = eval(expression);
        
        // Additional check for non-finite results
        if (!isFinite(result)) {
            resultInput.value = 'Math Error';
            historyInput.value = '';
            return;
        }
        
        historyInput.value = resultInput.value + ' =';
        resultInput.value = result;
        
        history.push(`${resultInput.value} = ${result}`);
        updateHistory();
    } catch (error) {
        resultInput.value = 'Error';
    }
}

function toggleScientific() {
    isScientificMode = !isScientificMode;
    const sciDiv = document.querySelector('.scientific');
    sciDiv.classList.toggle('active');
}

function toggleHistory() {
    if (history.length > 0) {
        const hist = history.slice(-5).join('\\n');
        alert('Recent History:\\n' + hist);
    }
}

function updateHistory() {
    // Limit history
    if (history.length > 20) {
        history.shift();
    }
}

// Keyboard support
document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    if (key >= '0' && key <= '9' || key === '.') {
        appendToDisplay(key);
    } else if (key === '+' || key === '-') {
        appendToDisplay(key);
    } else if (key === '*') {
        appendToDisplay('×');
    } else if (key === '/') {
        appendToDisplay('÷');
    } else if (key === 'Enter' || key === '=') {
        calculate();
    } else if (key === 'Escape') {
        clearAll();
    } else if (key === 'Backspace') {
        clearEntry();
    }
});

// Add click sound effect
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function() {
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 100);
        
        // Simple beep sound using Web Audio API
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = 800;
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.1);
    });
});
