let inputbox = document.getElementById('inputbox');
let buttons = document.querySelectorAll('button');

let string = '';

buttons.forEach(button => {
    button.addEventListener('click', event => {
        let value = event.target.innerText;

        if (value === '=') {
            try {
                string = eval(string).toString();
            } catch {
                string = 'Error';
            }
            inputbox.value = string;
        } else if (value === 'AC') {
            string = '';
            inputbox.value = '0';
        } else if (value === 'DEL') {
            string = string.slice(0, -1);
            inputbox.value = string || '0';
        } else if (event.target.id === 'plusminus') {
            if (string) {
                string = (-eval(string)).toString();
                inputbox.value = string;
            }
        } else {
            string += value;
            inputbox.value = string;
        }
    });
});
