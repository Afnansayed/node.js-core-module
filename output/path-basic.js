
const path = require('path');

console.log('Directory:' , __dirname);
console.log('File name:' , __filename);

console.log("\n" + "-".repeat(50) + "\n");
const filePath = "/shafayat/documents/nextLevel.pdf";

console.log("Directory: " , path.dirname(filePath));
console.log("Base Name: " , path.basename(filePath));
console.log("Extension  Name: " , path.extname(filePath));
console.log("File name: " , path.basename(filePath, path.extname(filePath)));
// console.log("Directory: " , path.dirname(__dirname));

console.log("\n" + "-".repeat(50) + "\n");

const parse = path.parse(filePath);
console.log('Parse path object',parse);


console.log("\n" + "-".repeat(50) + "\n");
console.log("Formeted path: ", path.format(parse));
