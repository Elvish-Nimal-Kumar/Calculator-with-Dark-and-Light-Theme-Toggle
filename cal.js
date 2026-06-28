function displayGreeting() {
    const now = new Date();
    const hours = now.getHours();
    let greeting;

    if (hours < 12) {
        greeting = "Good Morning!";
    } else if (hours < 18) {
        greeting = "Good Afternoon!";
    } else {
        greeting = "Good Evening!";
    }
    alert(greeting);
}

window.onload = function() {
    displayGreeting();
};

document.addEventListener('DOMContentLoaded', function () {
    const display = document.getElementById('display');
    const buttons = document.querySelectorAll('button');
    let currentInput = '';

    buttons.forEach(button => {
        button.addEventListener('click', function () {
            const id = this.id;

            if (id === 'clear') {
                currentInput = '';
            } else if (id === 'backspace') {
                currentInput = currentInput.slice(0, -1);
            } else if (id === 'equal') {
                try {
                    currentInput = eval(currentInput.replace(/×/g, '*').replace(/÷/g, '/')).toString();
                } catch {
                    currentInput = 'Error';
                }
            } else {
                // Replace multiply and divide symbols for evaluation
                const buttonText = this.innerText;
                if (buttonText === '×') {
                    currentInput += '*';
                } else if (buttonText === '÷') {
                    currentInput += '/';
                } else {
                    currentInput += buttonText;
                }
            }
            display.innerText = currentInput;
        });
    });

    document.querySelector('.theme-toggler').addEventListener('click', function () {
        document.querySelector('.calculator').classList.toggle('dark');
        this.classList.toggle('active');
    });
});
