function calculate() {
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);
    let operator = document.getElementById("operator").value;
     

    switch(operator) {
        case "+":
            result = num1 + num2;
            break;

        case "-":
            result = num1 - num2;
            break;

        case "*":
            result = num1 * num2;
            break;

        case "/":
            if (num2 === 0) {
                result = "Cannot divide by zero";
            } else {
                result = num1 / num2;
            }
            break;

        case "square":
            result = num1 * num1;
            break;

        case "sqrt":
            if (num1 < 0) {
                result = "Cannot find square root of negative number";
            } else {
                result = Math.sqrt(num1);
            }
            break;

        default:
            result = "Invalid operator";
    }

    document.getElementById("result").textContent = "Result: " + result;
}
