// modules = Encapsulated Code (only share minimum (what we want))
// CommonJS = every file is module (by default)

const names = require(`./4-firstModule`); // tgk balik 2-global js require is function to use module
const sayHi = require(`./5-SecondModule`);// require nih mcm import module dekat dlm file sini
const data = require(`./6-alternative-flavour`);
require(`./7-MindGrenade`);//bila kita ade function dekat module(7-MindGrenade) and assign dlm module tu kita takyah create variable and assign function so dia auto output 



// console.log(data);
// sayHi(`Daniel`);
// sayHi(names.john);
// sayHi(names.peter);