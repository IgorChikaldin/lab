// calculator.js
// Контракт: принимает только конечные числа и операции +, -, *, /.
// Деление на ноль и неизвестная операция запрещены.

function calculate(a, b, operation) {
    if (typeof a !== "number" || !Number.isFinite(a)) {
        throw new TypeError("Первый аргумент должен быть конечным числом");
    }

    if (typeof b !== "number" || !Number.isFinite(b)) {
        throw new TypeError("Второй аргумент должен быть конечным числом");
    }

    switch (operation) {
        case "+":
            return a + b;
        case "-":
            return a - b;
        case "*":
            return a * b;
        case "/":
            if (b === 0) {
                throw new RangeError("Деление на ноль недопустимо");
            }
            return a / b;
        default:
            throw new Error("Неизвестная операция");
    }
}

module.exports = { calculate };
