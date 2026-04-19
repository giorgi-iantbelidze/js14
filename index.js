function fun(){
let inp=document.getElementById("input").value;
let num=Math.floor(Math.random() * (100 - 1 + 1)) + 1;
if(num>inp){
    alert("naklebi aris")
}else if(num<inp){
    alert("meti aris")
}
else{
    alert("sworia")
}
}

