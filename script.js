// Password Strength Checker
const passwordInput = document.getElementById('passwordInput');
const togglePassword = document.getElementById('togglePassword');
const strengthBar = document.getElementById('strengthBar');
const strengthText = document.getElementById('strengthText');
const feedback = document.getElementById('feedback');

// Password Generator
const generateBtn = document.getElementById('generateBtn');
const generatedPassword = document.getElementById('generatedPassword');
const passwordLength = document.getElementById('passwordLength');
const lengthValue = document.getElementById('lengthValue');
const includeUppercase = document.getElementById('includeUppercase');
const includeLowercase = document.getElementById('includeLowercase');
const includeNumbers = document.getElementById('includeNumbers');
const includeSymbols = document.getElementById('includeSymbols');

// Toggle password visibility
togglePassword.addEventListener('click', () => {
    const type = passwordInput.type === 'password' ? 'text' : 'password';
    passwordInput.type = type;
    togglePassword.textContent = type === 'password' ? '👁️' : '🙈';
});

// Check password strength
passwordInput.addEventListener('input', () => {
    const password = passwordInput.value;
    const result = checkPasswordStrength(password);
    
    updateStrengthUI(result);
});

function checkPasswordStrength(password) {
    if (!password) {
        return { score: 0, strength: '', feedback: [] };
    }
    
    let score = 0;
    const feedback = [];
    
    // Length check
    if (password.length >= 8) score += 1;
    if (password.length >= 12) score += 1;
    if (password.length >= 16) score += 1;
    else if (password.length < 8) feedback.push('Use at least 8 characters');
    
    // Character variety
    if (/[a-z]/.test(password)) score += 1;
    else feedback.push('Add lowercase letters');
    
    if (/[A-Z]/.test(password)) score += 1;
    else feedback.push('Add uppercase letters');
    
    if (/[0-9]/.test(password)) score += 1;
    else feedback.push('Add numbers');
    
    if (/[^a-zA-Z0-9]/.test(password)) score += 1;
    else feedback.push('Add special characters');
    
    // Common patterns (negative points)
    if (/^[0-9]+$/.test(password)) {
        score -= 2;
        feedback.push('Avoid using only numbers');
    }
    if (/^[a-zA-Z]+$/.test(password)) {
        score -= 1;
        feedback.push('Mix letters with numbers and symbols');
    }
    if (/(.)\1{2,}/.test(password)) {
        score -= 1;
        feedback.push('Avoid repeating characters');
    }
    
    // Determine strength
    let strength = '';
    if (score <= 2) strength = 'Weak';
    else if (score <= 4) strength = 'Fair';
    else if (score <= 6) strength = 'Good';
    else strength = 'Strong';
    
    return { score: Math.max(0, score), strength, feedback };
}

function updateStrengthUI(result) {
    const { score, strength, feedback: feedbackList } = result;
    
    // Update bar
    const percentage = Math.min((score / 7) * 100, 100);
    strengthBar.style.width = `${percentage}%`;
    
    // Update colors
    let color = '';
    if (strength === 'Weak') color = '#f44336';
    else if (strength === 'Fair') color = '#ff9800';
    else if (strength === 'Good') color = '#2196f3';
    else if (strength === 'Strong') color = '#4caf50';
    
    strengthBar.style.background = color;
    strengthText.style.color = color;
    strengthText.textContent = strength ? `Strength: ${strength}` : '';
    
    // Update feedback
    if (feedbackList.length > 0) {
        feedback.innerHTML = '<strong>Suggestions:</strong><ul>' + 
            feedbackList.map(f => `<li>${f}</li>`).join('') + 
            '</ul>';
    } else if (strength === 'Strong') {
        feedback.innerHTML = '<strong>✓ Excellent password!</strong>';
        feedback.style.color = '#4caf50';
    } else {
        feedback.innerHTML = '';
    }
}

// Update length display
passwordLength.addEventListener('input', () => {
    lengthValue.textContent = passwordLength.value;
});

// Generate password
generateBtn.addEventListener('click', () => {
    const length = parseInt(passwordLength.value);
    const options = {
        uppercase: includeUppercase.checked,
        lowercase: includeLowercase.checked,
        numbers: includeNumbers.checked,
        symbols: includeSymbols.checked
    };
    
    // Validate at least one option is selected
    if (!options.uppercase && !options.lowercase && !options.numbers && !options.symbols) {
        alert('Please select at least one character type!');
        return;
    }
    
    const password = generatePassword(length, options);
    displayGeneratedPassword(password);
});

function generatePassword(length, options) {
    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowercase = 'abcdefghijklmnopqrstuvwxyz';
    const numbers = '0123456789';
    const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';
    
    let chars = '';
    let password = '';
    
    // Build character set
    if (options.uppercase) chars += uppercase;
    if (options.lowercase) chars += lowercase;
    if (options.numbers) chars += numbers;
    if (options.symbols) chars += symbols;
    
    // Ensure at least one character from each selected type
    if (options.uppercase) password += uppercase[Math.floor(Math.random() * uppercase.length)];
    if (options.lowercase) password += lowercase[Math.floor(Math.random() * lowercase.length)];
    if (options.numbers) password += numbers[Math.floor(Math.random() * numbers.length)];
    if (options.symbols) password += symbols[Math.floor(Math.random() * symbols.length)];
    
    // Fill remaining length
    for (let i = password.length; i < length; i++) {
        password += chars[Math.floor(Math.random() * chars.length)];
    }
    
    // Shuffle password
    return password.split('').sort(() => Math.random() - 0.5).join('');
}

function displayGeneratedPassword(password) {
    generatedPassword.innerHTML = `
        <span>${password}</span>
        <button class="copy-btn" onclick="copyToClipboard('${password}', this)">Copy</button>
    `;
}

function copyToClipboard(text, button) {
    navigator.clipboard.writeText(text).then(() => {
        button.textContent = 'Copied!';
        button.classList.add('copied');
        setTimeout(() => {
            button.textContent = 'Copy';
            button.classList.remove('copied');
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy:', err);
        alert('Failed to copy to clipboard');
    });
}
