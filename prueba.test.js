const analizeArr = require('./analizeArray');
const caesarCipher = require('./caesarCipher');
const calculator = require('./calculator');
const capitalize = require('./capitalize');
const reverseStr = require('./reverseString');




 

test('Cadenas de texto con la primera en mayuscula', () =>{
   expect(capitalize('hola mundo')).toBe('Hola mundo');
});


test('invertir una cadena de texto', () =>{

  expect(reverseStr("hola1")).toBe('1aloh');
});


test('calculadora de operaciones basicas', () =>{
  expect(calculator.add(4, 6)).toBe(10);
  expect(calculator.substract(7,8)).toBe(-1);
  expect(calculator.divide(2,2)).toBe(1);
  expect(calculator.multiply(3,2)).toBe(6);
  

});


test('funcion que analiza un array y devuelve un objeto', () => {
  const resultado= analizeArr([4, 3, 2, 1]);
  expect(resultado.min).toBe(1);
  expect(resultado.max).toBe(4);
  expect(resultado.average).toBe(2.5);
  expect(resultado.longitudMat).toBe(4);
});


test('function caesarCipher', () =>{
  expect(caesarCipher("XYZ", 3)).toBe("ABC");
});

