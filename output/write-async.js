const fs = require('fs');


fs.writeFile('./data/test-async.txt' , 'Application Sarted' , (err) => {
    if(err) return console.error("Error Eccurred:",err);

    console.log('File create successfully');
});

fs.appendFile('./data/test-async.txt' , '\nSecond line  any content user want ' , (err) => {
    if(err) return console.error("Append Error Eccurred:",err);
    console.log('File Append successfully');
})

fs.appendFile('./data/test-async.txt' , '\nThird line  any content user want ' , (err) => {
    if(err) return console.error("Append Error Eccurred:",err);
    console.log('File Append successfully');
})