console.log(document);

console.log(document.getElementsByTagName("h1"));

let para = document.getElementsByClassName("para1")

console.log(para);

let newatri = document.getElementsByName("place-1")
console.log(newatri);

let newelement = document.createElement("h2")

newelement.innerText = "Manipulating"

console.log(newelement);

document.body.append(newelement)
