module.exports.operaciones = async (event) => {
  const body = typeof event.body === 'string' ? JSON.parse(event.body || '{}') : event.body || {};
  const { operacion, a, b } = body;

  let resultado;

  switch (operacion) {
    case 'suma':
      resultado = a + b;
      break;
    case 'resta':
      resultado = a - b;
      break;
    case 'multiplicacion':
      resultado = a * b;
      break;
    case 'division':
      resultado = b !== 0 ? a / b : 'Error: división por cero';
      break;
    default:
      resultado = 'Operación no válida';
  }

  return {
    statusCode: 200,
    body: JSON.stringify({
      operacion,
      a,
      b,
      resultado
    }),
  };
};
