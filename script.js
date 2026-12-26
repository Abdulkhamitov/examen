const passwordInput = document.getElementById('password');
const copyBtn = document.getElementById('copy');
const lengthSlider = document.getElementById('length');
const lengthValue = document.getElementById('lengthValue');
const generateBtn = document.getElementById('generate');
const errorMsg = document.getElementById('errorMsg');

const chkLower = document.getElementById('chkLower');
const chkUpper = document.getElementById('chkUpper');
const chkDigits = document.getElementById('chkDigits');
const chkSpecial = document.getElementById('chkSpecial');

const strengthFill = document.getElementById('strengthFill');
const strengthText = document.getElementById('strengthText');

const CHAR_SETS = {
    lower: 'abcdefghijklmnopqrstuvwxyz',
    upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    digits: '0123456789',
    special: '!@#$%^&*()_+-=[]{}|;:,.<>?'
};

function generatePassword() {
    const selectedSets = [];
    if (chkLower.checked) selectedSets.push(CHAR_SETS.lower);
    if (chkUpper.checked) selectedSets.push(CHAR_SETS.upper);
    if (chkDigits.checked) selectedSets.push(CHAR_SETS.digits);
    if (chkSpecial.checked) selectedSets.push(CHAR_SETS.special);

    if (selectedSets.length === 0) {
        errorMsg.style.display = 'block';
        passwordInput.value = '';
        updateStrength('', 0);
        return;
    } else {
        errorMsg.style.display = 'none';
    }

    const allChars = selectedSets.join('');
    const length = parseInt(lengthSlider.value, 10);
    let password = '';

    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * allChars.length);
        password += allChars[randomIndex];
    }

    passwordInput.value = password;
    updateStrength(password, selectedSets.length);
}

function updateStrength(pwd, typesCount) {
    if (!pwd) {
        strengthFill.style.width = '0%';
        strengthText.textContent = '—';
        return;
    }

    let score = pwd.length + typesCount * 3;
    let width = Math.min(100, (score / 45) * 100);
    strengthFill.style.width = width + '%';

    if (score < 16) {
        strengthFill.style.backgroundColor = '#ef4444';
        strengthText.textContent = 'Слабый';
    } else if (score < 28) {
        strengthFill.style.backgroundColor = '#f59e0b';
        strengthText.textContent = 'Средний';
    } else {
        strengthFill.style.backgroundColor = '#10b981';
        strengthText.textContent = 'Надёжный';
    }
}

function copyPassword() {
    const pwd = passwordInput.value;
    if (!pwd) return;

    navigator.clipboard.writeText(pwd)
        .then(() => {
            const originalText = copyBtn.textContent;
            copyBtn.textContent = 'Скопировано!';
            setTimeout(() => copyBtn.textContent = originalText, 1500);
        })
        .catch(err => {
            console.error('Ошибка копирования: ', err);
            alert('Не удалось скопировать пароль.');
        });
}

generateBtn.addEventListener('click', generatePassword);
copyBtn.addEventListener('click', copyPassword);

lengthSlider.addEventListener('input', () => {
    lengthValue.textContent = lengthSlider.value;
    generatePassword();
});

[chkLower, chkUpper, chkDigits, chkSpecial].forEach(checkbox => {
    checkbox.addEventListener('change', generatePassword);
});

generatePassword();
