let button = document.querySelector('#btn')
let box = document.querySelector('#box')
let list = document.querySelector('#list')
let ubtn = document.querySelector('.ubtn')


let tasklist =[]
let uindex;

    button.addEventListener('click',function(){
    tasklist.push(box.value);
    box.value =''
    display()
})

function display(){

   
    list.innerHTML ='';
    for (let i = 0; i < tasklist.length; i++) {
    list.innerHTML += `<li class="item">${tasklist[i]} <button class="edit-btn">Edit</button> <button class="delete-btn">Delete</button></li>`;
    }
    
    let deleteBtn = document.querySelectorAll('.delete-btn');
    let dltArr = Array.from(deleteBtn)
    let editBtn = document.querySelectorAll('.edit-btn');
    let editArr = Array.from(editBtn);
    
    dltArr.map((btn,index) =>{
    btn.addEventListener('click', function() {
    tasklist.splice(index, 1);
    display();

    });     
   });

    editArr.map((btn, index) => {
    btn.addEventListener('click', function() {
    box.value = tasklist[index];
    uindex = index;
    ubtn.style.display = "inline-block";
    button.style.display = "none";
     });     
   });
}

 ubtn.addEventListener('click', function(){
    tasklist[uindex] = box.value;
    ubtn.style.display = "none";
    button.style.display = "inline-block";
    box.value = ''
    display();
 })
