function getData(){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            resolve("Data Recieved")
        }, 2000);
    });
}

const promise=getData()

promise.then(()=>{
    // console.log(msg);
    console.log("Success found in the callback");
})
.catch(()=>{
    console.log("failure found in the catch callback")
});
