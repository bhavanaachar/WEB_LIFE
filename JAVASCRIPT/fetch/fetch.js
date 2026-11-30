//! fetch--> inbuilt that deal with data.. push,pop, retrive, all crud operations.
//! API--> act as a bridge between the systems/servers. 
// fetch accepts the API (application programming interface) => that consists some data.

//! Handling Fetch method.
//~ it is a post method
// let data = fetch ('',{
//     method: 'POST'
// })

//~  default method of fetch is=> get (to retrive the data.)
// let data = fetch ('https://api.github.com/users')
// console.log(data); //? Promise { <pending> }

//~ to handle fetch by using the promise & json method.. we have to use two .then() & .catch()
//~ json method (to handle the non-readable data)

// let data = fetch ('https://api.github.com/users')
// .then((result)=>{
//     return result.json()
// })
// .then((finalData)=>{
//     console.log(finalData);
// })
// .catch((err)=>{
//     console.log(err);
// })

//~ handling fetch by async and await.
// let data = fetch('https://api.github.com/users')
// async function handlingData() {
//     try {
//         let result = await  data
//         let finalData =await result.json()
//         console.log(finalData);
        
    
//     } catch (err) {
//         console.log(err);
//     }
// }
// handlingData()

//~ handling fetch by .then() and catch()
// let data = fetch('https://api.github.com/users')
// .then((result)=>{
//     return result.json()    
// })
// .then((finaldata)=>{
//     console.log(finaldata);
// })
// .catch((err)=>{
//     console.log(err);
// })
