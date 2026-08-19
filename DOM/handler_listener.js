let button1 = document.getElementById("listener")
let button2 = document.getElementById("handler")


button1.addEventListener("click" , function(){
    console.log("First event");
    
})
button1.addEventListener("click" , function(){
    console.log("Second event");
    
})


button2.onclick=function(){
    console.log("First handle");
}
button2.onclick=function(){
    console.log("second handle");
}