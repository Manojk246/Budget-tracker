/*
function* generato()
{
    yield "fun"
    yield " gun "
    yield "lan"
}
let generator = generato()
console.log(generator.next());
console.log(generator.next().value);
console.log(generator.next().value);


let uname="vicky"
let age = 25
let dynamic = "employeeId"

let person= {
    uname,
    age,
    ['dynamic'] : "IAH%^&"
}
console.log(person['dynamic']);




let arr = fruits.forEach((cElement)=>{
    return cElement;
} 
);
console.log(arr);



let arr1 = fruits.map((cElement)=>{
    return cElement;
} 
);
console.log(arr1);


let fruits = ["Apple", "watermelon", "orange"];


fruits
    .map(x => x.toUpperCase())
    .filter(x => x.length > 6)
    .forEach(x => console.log(x));

    
fruits
    .map((fruit) => fruit.toUpperCase())
    .forEach((fruit) => {
        console.log(fruit);
    });
    
    let numbers = [50, 10, 30, 20, 40];

numbers.sort((a, b) => {
    return a - b;
});

console.log(numbers);


let newstr = "single thread";

console.log(newstr.slice(0,8));


let date = new Date();
console.log(date);

console.log(date.getFullYear());
console.log(date.getMonth());
console.log(date.getMinutes());

class Animal {

    constructor(name) {
        this.name = name;
    }

}

class Dog extends Animal {

    constructor(name, breed) {

        super(name);

        this.breed = breed;
    }

    bark() {
        console.log(this.name + " is barking");
    }
}

let dog = new Dog("Tommy", "Labrador");

console.log(dog.name);
console.log(dog.breed);
dog.bark();


console.log(Object.getPrototypeOf(dog));



let person = {
    name: "vicky",
    age : 30
}
console.log(person);

let newobj = Object.create(person);

console.log(newobj.name);


let employee = {
    ename : "vicky",
    age : 30,
    intro : (a,b)=>{
        console.log(this.ename);
        
    }
}
employee.intro();

let person = {
    name : "Man",
    age : 18
}

let person1 = {
    name : "vicky",
    age : 30,
    intro : function(a,b){
        console.log(this.name + " " + this.age + " " + (a+b));
        return (a+b)
    }
}

person1.intro.call(person , 10,20);
person1.intro.call(person1 , 10,20);
person1.intro.apply(person , [10,20]);
let newper = person1.intro.bind(person , 110,20);
console.log(newper());

let person = {
    name: "Vicky",
    address: {
        city: "Chennai"
    }
};

let person1 = { ...person };
person1.address.city= "coimbat"
person1.name= "Mano"
console.log(person1.address.city);
console.log(person.address.city);
console.log(person1.name);
console.log(person.name);
console.log(person1===person);

let newpromise =  new Promise((resolve, reject) => {
    let data=false;
    if(data)
    {
    resolve("data received");
        }    
    else{
        reject("data not received");
    }
})

newpromise.then((message)=>{
    console.log(message);
})
.catch((message)=>{
    console.log(message)
})

.finally(()=>
    {
console.log("end");
})

async function test() {
    
console.log("A");

    let result = await Promise.resolve("B");
    
    console.log(result);

    console.log("C");
}

test();
console.log("End");


fetch("https://fakestoreapi.com/carts/")
.then((response)=>{
    if(!response.ok)
    {
        throw new Error("Data not found")
    }
    else
    return response.json()
})
.then((data)=>{
    console.log(data)
    
})
.catch((error)=>{
    console.log(error.message);
    
})
*/

async function name() {
    
    try{
        let response =  await fetch("https://fakestoreapi.com/carts/")      
        if(!response.ok)
        {
            throw new Error("Data not found")
        }
        let data = await response.json()
        console.log(data[1]);
        
    }
    catch(error){
        console.log(error.message)
    }
}

name()
