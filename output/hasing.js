// password123;
//  jfjfkffkjff1564fdfh89ysfD#jaj

const crypto = require('crypto');

const md5Hash = crypto.createHash('md5').update('password123').digest('hex');
console.log("input: password123");
console.log("MD5 HashedPassword: ", md5Hash);

const sha256Hash = crypto.createHash('sha256').update('password123').digest('hex');
console.log("input: password123");
console.log("Sha256 HashedPassword: ", sha256Hash);

const sha512Hash = crypto.createHash('sha512').update('password123').digest('hex');
console.log("input: password123");
console.log("Sha512 HashedPassword: ", sha512Hash);

