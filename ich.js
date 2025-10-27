// function task1() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve("task1 completed");

//         }, 1000)
//     })
// }

// function task2() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve("task2 completed");

//         }, 1000)
//     })
// }

// function task3() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve("task3 completed");

//         }, 1000)
//     })
// }

// function task4() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve("task4 completed");

//         }, 1000)
//     })
// }

// function task5() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve("task5 completed");

//         }, 1000)
//     })

// }
// // task1(() => {
// //     task2(() => {
// //         task3(() => {
// //             task4(() => {
// //                 task5(() =>
// //                     console.log("all tasks are completed")
// //                 )
// //             })
// //         })
// //     })
// // })
// //
// //
// // OR IN THIS WAY
// task1().then(value => { console.log(value); return task2() })
//     .then(value => { console.log(value); return task3() })
//     .then(value => { console.log(value); return task4() })
//     .then(value => { console.log(value); return task5() })
//     .then(value => {
//         console.log(value);
//         console.log("all tasks are completed");
//     });
/*fetch("https://pokeapi.co/api/v2/pokemon/typhlosion")
    .then(response => console.log(response))
    .then(data => console.log(data))
    .catch(error => console.error(error));
    */
//
// OR
//
// async function fetchdata() {
//     try {
//         const response = await fetch("https://pokeapi.co/api/v2/pokemon/typhlosion");
//         if (!response.ok) {
//             throw new Error("could not fetch resources.");

//         }
//         const data = await response.json();
//         console.log(data);
//     } catch (error) {
//         console.error(error);

//     }
// }
// fetchdata();
fetch("https://jsonplaceholder.typicode.com/posts/1")
    .then(response => response.json())
    .then(data => {
        console.log("title:", data.title);


    });