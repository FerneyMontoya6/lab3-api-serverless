const hello = async (event, context) => {
    return {
        "statusCode": 200,
        "body": JSON.stringify({ 'message': 'Hola mundo - bienvenidos al curso de serverless framework en aws'})
    }
}

const name = async (event, context) => {
  const body = typeof event.body === 'string' ? JSON.parse(event.body || '{}') : event.body || {};
  const firstName = body?.firstName ?? 'Invitado';
  const lastName = body?.lastName ?? 'Invitado';

  return {
    statusCode: 200,
    body: JSON.stringify({
      message: `Hola ${firstName} ${lastName}, bienvenidos al curso de serverless framework en aws`,
    }),
  };
};

module.exports = {
    hello,
    name
};
