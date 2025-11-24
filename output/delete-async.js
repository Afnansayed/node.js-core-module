const fs = require('fs');

fs.writeFile('./data/test-delete-async.txt' , 'Application Sarted for delete' , (err) => {
    if(err) return console.error("Error Eccurred:",err);

    console.log('File create successfully');
});

fs.unlink('./data/test-deleter-async.txt' , (err) => {
    if (err) return console.error('Delete Error: ' , err);

    console.log('successfully deleted');
});
