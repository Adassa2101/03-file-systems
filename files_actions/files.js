import fs from 'node:fs';

/*fs.stat('./package.json', (err, stats) => {
    if (err) {
        console.log(err);
    }else {
        console.log(stats);
    }
    } );

fs.writeFile('./test.txt', 'aloha', (err) => {
    if (err) {
        console.log(err);
    }else {
        console.log('file created successfully');
    }
})

fs.appendFile('./test.txt', '\njava61', (err) => {
    if (err) {
        console.log(err);
    }else {
        console.log('file updated successfully');
    }
})*/

fs.readFile('./test.txt', 'utf-8', (err,data) => {
    if (err) {
        console.log(err);
    }else {
        console.log(data);
    }
})