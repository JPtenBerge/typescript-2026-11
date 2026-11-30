
// console.log('i voor de for:', i);
for (let i = 0; i < 5; i++) { // gehoist
    console.log('i:', i);
}
// console.log('i na de for:', i);



using bla = create();

// bla;
// try {
//     bla = create();
// }
// finally {
    
// }


function create() {
    return {
        [Symbol.dispose]() {

        },
        [Symbol.asyncDispose]() {
            
        }
    };
}