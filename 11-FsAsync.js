const {readFile,writeFile} = require(`fs`);

//utf8 tu ade sebab kita taknak output kita iaitu result keluar bufferr pelikn pelik sbb tu utf8 ade bagi output kita value dlm file
readFile(`./content/first.txt`,`utf8`,(error,result)=>{
    if(error)
    {
        console.log(`This is error`);
        return;
    }
    const first = result;
    readFile(`./content/second.txt`,`utf8`,(error,result)=>{
    if(error)
    {
        console.log(`This is error`);
        return;
    }
    const second = result;
    writeFile(`./content/result-async.txt`,`Here Is The ${first} and ${second}`,(error,result)=>{
        if(error)
        {
            console.log(`This is error`);
            return;
        }
        console.log(result);
    })
    })
})