const models = ['User', 'SolicitudRegistro', 'Finca', 'Gasto', 'Jornal', 'Cosecha', 'Venta'];

models.forEach(m => {
    console.log(`Loading ${m}...`);
    try {
        require(`./models/${m}`);
        console.log(`${m} OK`);
    } catch (err) {
        console.error(`FAILED loading ${m}:`, err);
        process.exit(1);
    }
});

console.log('Now loading index.js...');
require('./models/index');
console.log('Index OK');
