const box= document.getElementById("input");
const list= document.getElementById("tasks");
function addTask(){
    if(box.value=== ''){
        alert("write");
    }
    else{
    let li=document.createElement("li");
    li.innerHTML= box.value;
    list.appendChild(li);
    let cross=document.createElement("cross");
cross.innerHTML="\u00d7";
li.appendChild(cross);
}
box.value="";
}
list.addEventListener("click",function(e){
    if(e.target.tagName==="LI"){
        e.target.classList.toggle("checked");
    }
    else if(e.target.tagName==="CROSS"){
        e.target.parentElement.remove();
    }
}, false);
