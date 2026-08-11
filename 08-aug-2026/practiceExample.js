const button=document.getElementById("loadDashboard");

// getting count from html
const usersCount=document.getElementById("usersCount");
const productsCount=document.getElementById("productsCount");
const postsCount=document.getElementById("postsCount");

// getting content from html
const usersContent=document.getElementById("usersContent");
const productsContent=document.getElementById("productsContent");
const postsContent=document.getElementById("postsContent");

button.addEventListener("click", async ()=>{

    try{

       const[users,posts,comments]=await Promise.all(
        [
             fetch("https://jsonplaceholder.typicode.com/users"),
             fetch("https://jsonplaceholder.typicode.com/posts"),
             fetch("https://jsonplaceholder.typicode.com/comments")

        ]
       );

       if(!users.ok | !posts.ok || !comments.ok){
        throw new Error("Failed to load the data!")
       }
       const usersData= await users.json();
        const postsData= await posts.json();
         const commensData= await comments.json();

         usersCount.innerHTML=("Total Users"+":"+usersData.length);
         postsCount.innerHTML=("Total Posts"+":"+ postsData.length);
         productsCount.innerHTML=("Total Comment"+":"+ commensData.length);


    } 
    
    catch(error){
        console.log(error);

    }
    

});
