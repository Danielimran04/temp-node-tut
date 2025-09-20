const {readFileSync,writeFileSync} = require(`fs`);//buitl in read file or write file

//bawah nih adalah variable untuk baca file 
const first = readFileSync(`./content/first.txt`,`utf8`);//yang utf8 tu option je
const second = readFileSync(`./content/second.txt`,`utf8`);
console.log(first,second);

// nih untuk wirte file dia akan create file dan write ape yang nak kita tulis
// if kalau dh ade file dia overwrite
//                     location          ,               value
writeFileSync(`./content/result-sync.txt`,`HERE IS THE RESULT ${first},${second}`,{flag: `a`});