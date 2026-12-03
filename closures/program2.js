// Create a counter function that increments its count every time it is called.

function Counter() {

    let count = 0;

    function increment() {
        count++;
        console.log(count);
    }

    return { increment };
}

let counter = Counter();
counter.increment();
counter.increment();
counter.increment();
counter.increment();
counter.increment();

