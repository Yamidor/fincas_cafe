console.log('Testing dotenv...');
require('dotenv').config();
console.log('Dotenv OK');

console.log('Testing mysql2...');
require('mysql2');
console.log('Mysql2 OK');

console.log('Testing models...');
require('./models');
console.log('Models OK');

console.log('Testing routes...');
require('./routes/authRoutes');
require('./routes/registroRoutes');
console.log('Routes OK');
