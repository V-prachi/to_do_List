const btn=document.querySelector(".addbtn")
let ul=document.querySelector(".list")
let inputbox=document.querySelector("input")

btn.addEventListener("click",()=>{

if(btn.innerText=='Edit'){
  console.log('heloo')
  btn.innerText='Add'

}
  if(inputbox.value ===""){
    alert("Please Enter Value")
  }
  else
{
  let input=inputbox.value

  let task=document.createElement("li")
  task.innerText=input
  
  let controlbox=document.createElement("p") 
  task.append(controlbox)   
  ul.append(task)
  
  controlbox.classList.add('classbox')

// create and appending remove
  let remove=document.createElement("p")
  remove.innerText='Remove'
  controlbox.append(remove) 
    remove.addEventListener('click',()=>{
      task.remove()
  })
  remove.classList.add('remove')
  
  // create and appending edit
  let Edit=document.createElement("p")
  Edit.innerText='Edit'
  controlbox.append(Edit) 
  Edit.addEventListener('click',()=>{
  inputbox.value=task.firstChild.textContent
  inputbox.focus()
  btn.innerText='Edit'
     task.remove()
  })

  Edit.classList.add('edit')
  inputbox.value ="" 

}
})
