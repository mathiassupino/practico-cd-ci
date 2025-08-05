function suma(a, b) {
    return a + b;
}

test('suma de 2 y 2 es 4', () => {
    expect(suma(2, 2)).toBe(4);
});