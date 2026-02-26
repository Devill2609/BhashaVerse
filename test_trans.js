const { translate } = require('@vitalets/google-translate-api'); translate('Hello, how are you?', { to: 'mr' }).then(res => console.log(JSON.stringify(res, null, 2))).catch(console.error);
