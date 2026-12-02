// calculator.test.js
const test = require("node:test");
const assert = require("node:assert/strict");
const { calculate } = require("./calculator");

// Обычный случай
test("обычный случай: сложение 8 + 2", () => {
    assert.equal(calculate(8, 2, "+"), 10);
});

// Два граничных случая
test("граничный случай 1: ноль плюс ноль", () => {
    assert.equal(calculate(0, 0, "+"), 0);
});

test("граничный случай 2: отрицательные числа при умножении", () => {
    assert.equal(calculate(-4, -3, "*"), 12);
});

// Некорректный ввод по контракту
test("некорректный ввод: строка вместо числа", () => {
    assert.throws(() => calculate("8", 2, "+"), TypeError);
});

// Дополнительный сценарий
test("дополнительный сценарий: деление с дробным результатом", () => {
    assert.equal(calculate(7, 2, "/"), 3.5);
});

// Запрещённые операции
test("деление на ноль запрещено", () => {
    assert.throws(() => calculate(10, 0, "/"), RangeError);
});

test("неизвестная операция запрещена", () => {
    assert.throws(() => calculate(10, 2, "%"), Error);
});
