const todoList = [{name:'make dinner',dueDate:'2022-12-12'},{name:'cook food',dueDate:'2022-12-12'}];
renderTodoList();
function renderTodoList(){
  let todoListHTML = '';
  todoList.forEach((todoObject, index)     =>  {
    const{ name, dueDate} = todoObject;
    const html = `
    <div>${name}</div>
    <div>${dueDate}</div>
    <button class="todo-delete-button js-todo-delete-button">Delete
    </button>
    `;

    todoListHTML += html;
  })
  /*
  for(let i = 0; i < todoList.length; i++){
    //This is called generating HTML instead of adding element inside the html we can add the element inside the javascript.It is the standard way of writing the code.
    const todoObject = todoList[i];
    //const name = todoObject.name;
    // const dueDate = todoObject.dueDate;
    const{ name, dueDate} = todoObject;
    const html = `
    <div>${name}</div>
    <div>${dueDate}</div>
    <button onclick="todoList.splice(${i},1);
    renderTodoList();" class="todo-delete-button">Delete
    </button>
    `;

    todoListHTML += html;
    
}*/
  // console.log(todoListHTML);
  /*we added the div element because paragraph element can not contain another paragraph element.and <div> element can contain paragraph,button and other div */
  document.querySelector('.js-todo-list').innerHTML = todoListHTML;

  document.querySelectorAll('.js-todo-delete-button')
    .forEach((deleteButton, index) => {
      console.log(index);
      deleteButton.addEventListener('click',()=>{
        todoList.splice(index,1);
        renderTodoList();
      })
    });
  //.innerText will only write the text within the backtick while innerHTML will convert the text inside backtick if it is HTML element.
  // console.log(todoListHTML);

}
document.querySelector('.js-todo-add-button').addEventListener('click',()=>{
  addTodoList();
})
function addTodoList(){
  const inputElement = document.querySelector('.js-input-name');
  const name = inputElement.value;
  const dateElement = document.querySelector('.js-due-date');
  const dueDate = dateElement.value;
  //todoList.push({name,dueDate});//if the property name and value are same we can just use one time to push rhe element.
  todoList.push({name:name,
  dueDate:dueDate});
  // console.log(todoList);
  inputElement.value = '';
  renderTodoList();//After adding the todo inside the list we have to display it on the web page for that we need to call the function renderTodoList().
}
/*
let i = 1;
while(i <= 5){
  console.log(i);
  // i = i + 1;
  i += 1
}
for(let i = 1; i <= 5; i++){
  console.log(i);
}

let randomNumber = 0;
while(randomNumber < 0.5){
  randomNumber = Math.random();
  console.log(randomNumber);
}*/
/*
const todoList = ['makedinner','wash clothes','eat food']
for(let index = 0; index <= todoList.length; index++){
  const value = todoList[index];
  console.log(value);
} */
/*Accumulatr Pattern
const nums = [1,2,3];
let total = 0;//Accumulator Variable
for(let i = 0; i<nums.length; i++){
  const num = nums[i];
  total += num;
}
console.log(total);
*/
/*
const nums = [1,2,3,4];
let numsDoubled = [];
for(let i=0;i < nums.length; i++){
  const num = nums[i];
  numsDoubled.push(num * 2);
}
console.log(numsDoubled);
*/