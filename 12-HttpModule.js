const http = require(`http`);// built in http

//request= client request web browser because you have the infomation
// response =  sending back

const server = http.createServer((request,response)=>{
    if(request.url===`/`)// '/' maksud dia homepage so dlm homepage response.end=output
    {
        response.end(`Welcome to our homepage`);
    }
    if(request.url===`/about`)// /about=dekat page about url 
    {
        response.end("Here is our short story");
    }
    response.end(`<h1>OOPS!!</h1>
        <p>We can't seem to find the page you are looking for</p>
        <a href="/">Back Home</a>`);
})

// so dia akan auto jadi localhost:5000
server.listen(5000);
