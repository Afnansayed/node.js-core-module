
const fs = require('fs');

try {
    const data = fs.readFileSync('./data/dairy.txt' , 'utf-8');
    console.log(data);
}catch(err){
    console.error(err.message);
}

console.log('check what syncronise do');




  