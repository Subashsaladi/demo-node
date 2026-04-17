// const register=require('./Registration');
// require('./1-demo');
// const data=require('./2-demo')
// console.log(data)
// const os=require('os')

// function sayHello() {
//           console.log("hello js world");
// }
// sayHello();
// register.checkUser()
// register.Create()
// console.log(os.hostname());



//Built in modules
// 1.OS :provides operating system information 
// const os= require('os')
// console.log(os.hostname());
// // console.log(os.cpus())


// //2.fs (file System) : used to create files and used to work with files(read/write/update/delete)
// const fs= require('fs')

// fs.writeFile('./sample.txt','Testing writefile module ',(err)=>
// {
//     if(err)
//     {
//         console.log("Error occured");
//         return
//     }
//     console.log("file created successfully")
// })




// fs.readFile('./sample.txt','utf-8',(err,data)=>
// {
//     if(err)  
//     {
//         console.log("Error occured");
//         return
//     }
//     console.log("data is : ",data);
// })


// Path module : it will interact with files

// const path=require('path')
// console.log(path.sep)

// const filepath= path.join('/content/','subfolder','text.txt')
// console.log(filepath)

// const base=path.basename(filepath)
// console.log(base)

// const dir=path.resolve(__dirname,'content','subfolder','text.txt')
// console.log(dir)

// HTTP Module : to create webservers
const http =require('http')
const server =http.createServer((req,res)=>{
    // console.log(req);
    // res.write('welcome to Subash homepage')
    // res.end()




if(req.url==='/')
{
    res.end('welcome to homepage')
}
if(req.url==='/about'){
    res.end('here is about bio story')
}
res.end(`
    <h1>Oops!</h1>
    <p>we cant see what we are looking for</p>
    <a href='/'>backHome</a>
    
    `)



});
server.listen(5000);
