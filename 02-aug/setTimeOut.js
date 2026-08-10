// setTimeout(()=>{
//     console.log("level 1 call back")
// }
// setTimeout(()=>
// {
//     console.log("level 2 call back!")
// }
// setTimeout(()=>
// {
//     console.log("level 3 call back!")
// },1000),2000),3000)-

setTimeout(()=>{
    console.log("level 1 call back!");
    setTimeout(()=>{
        console.log( "level 2 call back!");

        setTimeout(() => {
            console.log("level 3 call back!")
        }, 1000);

    },2000)
    
},1000)