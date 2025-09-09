//iterators and generators



//iterators



//iterator ek aisa object hai jo ek sequence define karta hai aur jab wo sequence khatam ho jati hai to ek return value bhi de sakta hai

//iterator Iterator protocol ko implement karta hai jisme ek next() method hota hai jo ek object return karta hai jisme do properties hoti hain: value aur done

//value: sequence ka agla value
//done: ek boolean jo true hota hai agar sequence ka last value consume ho chuka hai






//an iterator is an object that defines a sequence and potentially a return value upon its termination

//an iterator implements the Iterator protocol by having a next() method that returns an object with two properties: value and done

//value: the next value in the sequence
//done: a boolean which is true if the last value in the sequence has already been consumed



//manually creating an iterator

function fetchNextElement(array) {
    let index = 0;

    function next() {
        if (index >= array.length) {
            return undefined;
        }
        const element = array[index];
        index++;
        return element;
    }

    return next;
}

const arr = [1, 2, 3, 4, 5];
const getNextElement = fetchNextElement(arr);

console.log(getNextElement()); // 1
console.log(getNextElement()); // 2
console.log(getNextElement()); // 3
console.log(getNextElement()); // 4
console.log(getNextElement()); // 5
console.log(getNextElement()); // undefined


console.log("\n\n");


//using iterator protocol

function createIterator(array) {
    let index = 0;
    return {
        next: function() {
            if (index < array.length) {
                const value = array[index];
                index++;
                return { value, done: false };
            }
            return { value: undefined, done: true };
        }
    };
}

const iterator = createIterator(arr);

//iterator is object with next() method
console.log(iterator.next()); // { value: 1, done: false }
console.log(iterator.next()); // { value: 2, done: false }
console.log(iterator.next()); // { value: 3, done: false }
console.log(iterator.next()); // { value: 4, done: false }
console.log(iterator.next()); // { value: 5, done: false }
console.log(iterator.next()); // { value: undefined, done: true }

console.log("\n\n");





//iterable protocol

//iterable ek aisa object hai jisme ek special method hota hai jiska naam Symbol.iterator hota hai jo ek iterator return karta hai  

//iterable implements the Iterable protocol by having a special method with the key Symbol.iterator that returns an iterator

//for..of loop aur spread operator iterable objects ke sath kaam karte hain 

//for..of loop aur spread operator iterable objects ke sath kaam karte hain

//what is iterable?

//an object is iterable if it implements the Iterable protocol by having a special method with the key Symbol.iterator that returns an iterator




















//generators

//generator ek special type ka function hota hai jo apni execution ko pause aur resume kar sakta hai

//generator function ko define karne ke liye function* syntax ka use kiya jata hai

//generator function ke andar yield keyword ka use karke values ko yield kiya jata hai  

//generator function jab call kiya jata hai to wo ek generator object return karta hai jo iterator protocol ko implement karta hai

//generator function ke andar yield keyword ka use karke values ko yield kiya jata hai  





//a generator is a special type of function that can pause and resume its execution

//a generator function is defined using the function* syntax    

//inside a generator function, the yield keyword is used to yield values

//when a generator function is called, it returns a generator object that implements the iterator protocol

//inside a generator function, the yield keyword is used to yield values

function* simpleGenerator() {
    yield 1;
    yield 2;
    yield 3;
}

const gen = simpleGenerator();

console.log(gen.next()); // { value: 1, done: false }
console.log(gen.next()); // { value: 2, done: false }
console.log(gen.next()); // { value: 3, done: false }
console.log(gen.next()); // { value: undefined, done: true }


console.log("\n\n");

//passing values to generator




//next() method ko jo value pass ki jati hai wo current yield expression ka result ban jati hai

//next() ka pehla call generator ko start karta hai aur use pehle yield expression tak chalata hai

//subsequent calls to next(value) generator ko resume karte hain aur value ko current yield expression tak pahunchate hain

//next() method ko jo value pass ki jati hai wo current yield expression ka result ban jati hai





//the value passed to the next() method becomes the result of the current yield expression

//the first call to next() starts the generator and runs it until the first yield expression

//subsequent calls to next(value) resume the generator and pass value to the current yield expression

//the value passed to the next() method becomes the result of the current yield expression



function* valuePassingGenerator() {
    const first = yield 'First yield';
    console.log('First received:', first);
    const second = yield 'Second yield';
    console.log('Second received:', second);
    yield 'Third yield';
}

const valueGen = valuePassingGenerator();

console.log(valueGen.next()); // { value: 'First yield', done: false }
console.log(valueGen.next('Value for first yield')); // First received: Value for first yield
                                                     // { value: 'Second yield', done: false }
console.log(valueGen.next('Value for second yield')); // Second received: Value for second yield
                                                      // { value: 'Third yield', done: false }
console.log(valueGen.next()); // { value: undefined, done: true }


