/*
    =======================================
    == 072 setInterval and clearInterval ==
    =======================================
    - setInterval()
    - clearInterval()

    <button id="btn">stop</button>
*/

// let btn = document.getElementById('btn');

// let index = 0;
// setInterval(() => {
//     console.log('hello world');
//     console.log(index++);
// }, 1000);


// repeat the function each second
let counter = setInterval(countDown, 1000);

let count = 5;

// stop the counter if the count == 0
function countDown() {
    console.log(`count is: ${count}`);
    count -= 1;
    if (count === 0) {
        console.log('counter is finished !');
        clearInterval(counter);
    }
}
