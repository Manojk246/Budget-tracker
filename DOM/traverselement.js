let getparent = document.querySelector(".child1")

console.log(getparent.parentElement);

let getparent1 = document.querySelector("html")

console.log(getparent1.parentElement);
console.log(getparent1.parentNode);


function childclass()
{
    let getchild = document.querySelector(".parent")
    console.log(getchild.childElementCount);
    
}
