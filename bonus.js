function main(num) {


    if (Number.isInteger(num)) {
        let thenumber = num
        let obj = {
            increment() { console.log(++thenumber) },
            decrement() { console.log(--thenumber) },
            reset() { console.log(num) }
        }
        return obj;
    } else {
        console.log(`the number ${num} is not interger`)
    }

}

var res = main(3)


res.increment()
res.decrement()
res.decrement()
res.reset()