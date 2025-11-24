
const fs = require('fs');

 fs.readFile('./data/dairy.txt' ,'utf-8', (error , data) => {
     if(error){
        console.error("Error Eccurred: ",error);
     }else {
        console.log(data);
     }
});

console.log('hi');

