console.log("This is the First.js file.");
const fs = require('fs');
fs.writeFile('output.txt', 'Hello, World!', (err) => {
    if (err) console.log('Error occured');
    else console.log('File written successfully');
})