const aparelhos = [
    { modelo: 'Galaxy A55', so: 'Android', preco: 2299, sensores: ['NFC'] },
    { modelo: 'iPhone 15', so: 'iOS', preco: 5999, sensores: ['LiDAR'] },
    { modelo: 'Moto G85', so: 'Android', preco: 1499, sensores: ['proximidade'] },
    { modelo: 'Redmi Note 13', so: 'Android', preco: 1399, sensores: ['infravermelho'] }
];

console.log(aparelhos.filter(a => a.so === 'Android'));

console.log(aparelhos.map(a => a.modelo));

console.log(aparelhos.find(a => a.sensores.includes('infravermelho')));

console.log(aparelhos.filter(a => a.preco < 2000));