        const display = document.getElementById('display');
        const buttons = document.querySelectorAll('button');
        let currentInput = '';
        let operator = '';
        let firstValue = '';
        let waitingForSecondValue = false;

        function updateDisplay(value) {
            display.textContent = value;
        }

        buttons.forEach(btn => {
            btn.addEventListener('click', () => {
                if (btn.hasAttribute('data-number')) {
                    if (waitingForSecondValue) {
                        currentInput = btn.getAttribute('data-number');
                        waitingForSecondValue = false;
                    } else {
                        if (btn.getAttribute('data-number') === '.' && currentInput.includes('.')) return;
                        currentInput = currentInput === '0' ? btn.getAttribute('data-number') : currentInput + btn.getAttribute('data-number');
                    }
                    updateDisplay(currentInput);
                } else if (btn.hasAttribute('data-operator')) {
                    if (currentInput === '') return;
                    if (firstValue && operator && !waitingForSecondValue) {
                        firstValue = calculate(firstValue, currentInput, operator);
                        updateDisplay(firstValue);
                    } else {
                        firstValue = currentInput;
                    }
                    operator = btn.getAttribute('data-operator');
                    waitingForSecondValue = true;
                } else if (btn.id === 'equal') {
                    if (firstValue && operator && currentInput) {
                        let result = calculate(firstValue, currentInput, operator);
                        updateDisplay(result);
                        currentInput = result;
                        firstValue = '';
                        operator = '';
                        waitingForSecondValue = false;
                    }
                } else if (btn.id === 'clear') {
                    currentInput = '';
                    firstValue = '';
                    operator = '';
                    waitingForSecondValue = false;
                    updateDisplay('0');
                }
            });
        });

        function calculate(a, b, op) {
            a = parseFloat(a);
            b = parseFloat(b);
            if (op === '+') return (a + b).toString();
            if (op === '-') return (a - b).toString();
            if (op === '*') return (a * b).toString();
            if (op === '/') return b !== 0 ? (a / b).toString() : 'Error';
            return b.toString();
        }
   