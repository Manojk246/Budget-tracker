function manipulate(){
    let newelement = document.createElement("li")
    
    let input = document.querySelector("input")
    
    newelement.innerText = input.value
    
    //console.log(newelement);

    let orderlist = document.querySelector("ol")

    newelement.style.color="red"

    orderlist.prepend(newelement)
    
    
}