const path = require(`path`);// node js built in path

console.log(path.sep);//path sperator=path.sep

const filePath = path.join(`/content`,'subfolder',`test.txt`);// ini utnuk dapat kan file path
console.log(filePath);

const base = path.basename(filePath);// ini untuk dapatkan base name dia iaitu test.txt
console.log(base);

const absolute = path.resolve(__dirname,`content`,`subfolder`,`test.txt`);// ini whole path
console.log(absolute);

