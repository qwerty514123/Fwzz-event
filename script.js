function login() {
    let username = document.getElementById('username').value;
    let password = document.getElementById('password').value;
    let message = document.getElementById('message');

if (username === 'Andi' && password === '123') {
    message.style.color = 'green';
    message.textContent = 'Correct';

    setTimeout(function () {
        window.location.href = 'home.html';
    }, 1000);

} else {
    message.style.color = 'red';
    message.textContent = 'Incorrect'
}

}