import fs from 'node:fs';
import {differenceInYears} from 'date-fns';

fs.readFile('./employees.csv', 'utf-8', (err, data) => {
    if (err) {
        console.log(err)
    }else {
        const arr = data.split('\n');
        arr.shift();
        //console.log(arr);
        let salary = 0;
        let age = 0;
        for (let i = 0; i < arr.length; i++) {
           // console.log(arr[i]);
            const cells = arr[i].split(',');
            //console.log(cells);
            salary +=  +cells[2];
            age +=  differenceInYears(new Date(), new Date(cells[3]));
        }
        console.log(`total salary: ${salary}`);
        console.log(`total employees: ${arr.length}`);
        console.log(`average salary: ${salary/arr.length}`);
        console.log(`average age: ${age/arr.length}`);
    }
})