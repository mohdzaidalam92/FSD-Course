// function downloadOpen(){
//     downloadDocument();

//     setTimeout(() =>{
//         openDocument();
//     },3000);
// }

function download(openDocCallBack){
    console.log("downloading......");

    setTimeout(()=>{
        console.log("downloaded");

        setTimeout(()=>{
            console.log("openimg the document");

            openDocCallBack();

        },3000)
    },1000)
}

download(()=>{
    console.log("document opened");
})