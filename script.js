function submitName() {
    const nameInput = document.getElementById('name-input');
    const name = nameInput.value.trim();
    
    if (name) {
        document.getElementById('welcome-page').style.display = 'none';
        document.getElementById('portfolio-page').style.display = 'flex';
        document.getElementById('moving-text').innerText = `Welcome, ${name}!`;
    } else {
        alert('Please enter your name.');
    }
}

function showPortfolio() {
    document.getElementById('portfolio-details').style.display = 'block';
}
