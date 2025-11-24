const fs = require('fs');


try{
fs.writeFileSync('./data/test-sync.txt', 'Application sarted');
console.log('file created');
}catch(err){
    console.error(7, err.message);
}

try{
    fs.writeFileSync('./data/test-sync.txt', 'Application sarted 2');
    console.log('file created 2');
}catch(err){
    console.error(15, err.message);
}




const data = `\nUser login in ${new Date().toISOString()}`

try {
fs.appendFileSync('./data/test-sync.txt' , data);
console.log('Data is appended');
} catch (err) {
    console.error("Append Error:", err.message);
}
