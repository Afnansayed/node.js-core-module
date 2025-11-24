const fs = require('fs');

try{
    fs.writeFileSync('./data/test-delete-sync.txt', 'Application sarted ');
    console.log('file created');
    }catch(err){
        console.error(7, err.message);
}

try {
    fs.unlinkSync('./data/test-delete-sync.txt');
    console.log('file deleted');
} catch (err) {
    console.error('Delete Error:', err.message);
}

