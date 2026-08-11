async function getPosts()
{
    console.log("API call to /posts");
     const response=await fetch("https://jsonplaceholder.typicode.com/posts");
     const posts=await response.json();
     console.log("posts recieved");
     return posts;
}

async function getUsers()
{
    console.log("API call to /users");
     const response=await fetch("https://jsonplaceholder.typicode.com/users");
     const users=await response.json();
     console.log("users recieved");
     return users;
}

async function getTodo()
{
    console.log("API call to /todos");
     const response=await fetch("https://jsonplaceholder.typicode.com/todos");
     const Todo=await response.json();
     console.log("Todos recieved");
     return Todo;
}

// async function main() {
//     console.log("Main function started")
//     await getPosts(); 
//     await getUsers();
//     await getTodo();
//     console.log("main function completed")

    
// }

// main();
async function main(){
    console.log("main function started");

    const [posts,users,Todo]=await Promise.all(
       [ getPosts(),
        getUsers(),
        getTodo()
       ]
    );
    console.log(posts[0]);
    console.log(users[0]);
    console.log(Todo[0]);

    console.log("main function completed!")
}

main();
