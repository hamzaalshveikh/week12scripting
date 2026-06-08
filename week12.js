var my_choose=prompt("which one you choose teakwando or kungfu ?"+" " )

function sport(name) {
 if(name === "teakwando"){
    
    for (var i=0; i<name.length; i++){
        alert(name[i])
    }
 }
 else if(name==="kungfu"){
   var text= ""
   for (var i=0; i<name.length; i++){
       var char = name.charAt(i);
       text+=char;
       alert((text))
        
   }
 }
 else{ alert("enter correct")}

}
sport(my_choose)
