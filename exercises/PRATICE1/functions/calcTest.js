function calc(num1, num2, op) {
    let result = op
    switch (result) {
        case '+':
            return num1 + num2;
        case '-':
            return num1 - num2;
        case '*': 
            return num1 * num2;
        case '/':
            return num1 / num2;
        default:
            console.log("Operador Invalido");
    }
}

export default calc;