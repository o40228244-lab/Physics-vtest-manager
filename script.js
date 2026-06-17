let database =
JSON.parse(localStorage.getItem("physics")) || {};


let students=[];

let tests=[];

let currentList="";




function chooseOption(){


let op=document.getElementById("optionBox").value;


if(op=="new"){

newBox.style.display="block";

}


if(op=="import"){


let data="";


for(let x in database){

data+=x+"\n";

}


let name=prompt(
"Enter List Name\n"+data
);



if(database[name]){


currentList=name;

students=database[name].students;

tests=database[name].tests;


open();


}



}



}




function createList(){


currentList=
document.getElementById("listName").value;


database[currentList]={

students:[],
tests:[]

};


open();


}




function open(){


testArea.style.display="block";


title.innerHTML=currentList;


render();


}




function addStudent(){


let n=prompt("Student Name");


if(n){


students.push({

name:n,
marks:[]

});


render();


}



}




function addTest(){


let no=testNo.value;


tests.push({

no:no,
date:date.value,
total:total.value


});



students.forEach(s=>{

s.marks.push("A");

});



render();


}




function render(){


head.innerHTML="<th>Name</th>";



tests.forEach(t=>{


head.innerHTML+=

`<th>
${t.no}<br>
${t.date}<br>
${t.total}
</th>`;


});



body.innerHTML="";



students.forEach((s,i)=>{


let row=

`<tr>
<td>${s.name}</td>`;



s.marks.forEach((m,j)=>{


row+=`

<td>

<input value="${m}"

style="${m=="A"?'color:red':''}"

onfocus="if(this.value=='A')this.value=''"

onchange="students[${i}].marks[${j}]=this.value||'A'">

</td>

`;


});


row+="</tr>";


body.innerHTML+=row;


});


}




function saveData(){


database[currentList]={

students:students,

tests:tests

};



localStorage.setItem(

"physics",

JSON.stringify(database)

);


alert("Saved");


}




function pdf(){


let doc=new jspdf.jsPDF();


doc.text(
"Physics Test Result",
70,15
);



let rows=[];


students.forEach(s=>{

rows.push([

s.name,

...s.marks

]);

});



doc.autoTable({

head:[

[
"Name",
...tests.map(t=>t.no)

]

],


body:rows

});



doc.save(
"Physics_Result.pdf"
);


}