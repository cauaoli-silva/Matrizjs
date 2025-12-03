const { getCarro, getMoto, getCaminhao } = require('./matrizes');

describe('Testes das funções de busca de veículos', () => {

  test('Deve retornar o carro "monza"', () => {
    const resultado = getCarro('monza');
    expect(resultado).toEqual({ modelo: "monza", cilindrada: "2000", marca: "chevrolet", ano: "1993" });
  });

  test('Deve retornar a moto "ninja"', () => {
    const resultado = getMoto('ninja');
    expect(resultado).toEqual({ modelo: "ninja", cilindrada: "600", marca: "kawasaki", ano: "2018" });
  });

  test('Deve retornar o caminhão "volvo fh"', () => {
    const resultado = getCaminhao('volvo fh');
    expect(resultado).toEqual({ modelo: "volvo fh", cilindrada: "13000", marca: "volvo", ano: "2022" });
  });

  test('Deve retornar undefined para um carro inexistente', () => {
    const resultado = getCarro('fusca');
    expect(resultado).toBeUndefined();
  });

});
