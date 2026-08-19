let input = document.querySelector("input")

function addvalue(elementvalue)
{
    input.value+=elementvalue
}

function clearval()
{
    input.value=""
}


function delval(elementvalue){
    input.value = input.value.substring(0,input.value.length-1)
}

function evalval()
{
    input.value = eval(input.value)
}