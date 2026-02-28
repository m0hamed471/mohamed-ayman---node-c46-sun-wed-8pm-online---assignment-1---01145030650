function one() {
    let string = "123"
    let number = +string + 7
    console.log(number)
}

one()










// //..................











function two(value) {

    value ? console.log("valid") : console.log("invalid")
}

two(null)










// //..............










function three() {
    for (let i = 1; i <= 10; i++) {
        if (i % 2 == 0) {
            continue
        }
        console.log(i)
    }
}
three()







// //................







function four() {
    let numbers = [1, 2, 3, 4, 5]
    let newArray = numbers.filter((num) => num % 2 == 0)
    console.log(newArray)
}
four()







// //............................







function five() {
    let firstaArray = [1, 2, 3]
    let secondArray = [4, 5, 6]
    let mergedArray = [...firstaArray, ...secondArray]
    console.log(mergedArray)
}
five()







// //..............................








function six(day) {


    switch (day) {
        case 1:
            console.log("saturday");
            break;

        case 2:
            console.log("sunday");
            break;

        case 3:
            console.log("monday");
            break;
        case 4:
            console.log("tuesday")
            break;
        case 5:
            console.log("wednesday")
            break;
        case 6:
            console.log("thursday")
            break;
        case 7:
            console.log("friday")

    }
}
six(5)







//................










function seven() {
    let strings = ["a", "ab", "abc"]
    let lengths = strings.map((slot) => slot.length)
    console.log(lengths)
}

seven()











//.....................






function eigth(num) {
    num % 3 == 0 && num % 5 == 0 ? console.log("“Divisible by both”") : console.log(" “not Divisible by both”")
}
eigth(3)




//.........................




function nine(num) {
    let squar = () => num ** 2
    console.log(squar())
}
nine(3)









//...............


function ten({ name, age }) {
    console.log(`${name} is ${age} years old`)
}
ten({ name: "mohamed ayman", age: 26 })






//........................



function eleven() {
    let sum = 0
    for (let i of arguments) {
        sum += i
    }
    console.log(sum)
}

eleven(2, 3, 4, 5, 6, 7, 8, 9)







//................






function twelve() {
    let prom = new Promise((res, rej) => {
        setTimeout(() => {
            res("“Success”")
        }, 3000);
    }).then((value) => {
        console.log(value)
    })
}
twelve()












//...............




function thirteen(arr) {
    console.log(Math.max(...arr))
}

thirteen([1, 3, 7, 2, 4])



//................


function fourteen(obj) {
    console.log(Object.keys(obj))
}

fourteen({ name: "mohamed ayman", age: 26 })



//................


function fifteen(str) {
    console.log(str.split(" "))
}

fifteen("The quick brown fox")





//............