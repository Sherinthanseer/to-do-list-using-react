import React, { useState } from 'react'

function Todo() {
    const [task,settask]=useState("")
    const [todoList,setTodoList]=useState([])
    const [editId,setEditId]=useState(null)
    const handleChange=(e)=>{
        settask(e.target.value)
    }

    const addTask=()=>{
        if(task.trim()==""){
            return
        }
        else{
            const newTask={id:Date.now(),text:task}
            setTodoList([...todoList,newTask])
            settask("")
        }
    }
    const deleteTask=(id)=>{
       const newlist=todoList.filter((item)=>item.id!==id)
        setTodoList(newlist)
    }
    const editTask=(id)=>{
        setEditId(id)
        const editItem=todoList.find((item)=>item.id==id)
        settask(editItem.text)
    }
    const updateTask=()=>{
       const newlist=todoList.map((item)=>item.id==editId? {...item,text:task}: item)
        setTodoList(newlist)
        settask("")
        setEditId(null)
    }

  return (
    <div>
     <h2>To-Do App</h2>
     <input type="text" onChange={handleChange} value={task} placeholder='add a task' />
    {editId==null ?<button type="button" onClick={addTask}>add</button>:
     <button type="button" onClick={updateTask}>update</button>
}
     <ul>
        {
            todoList.map((item)=>(
                <li key={item.id}>
                    <span>
                        {item.text}
                    </span>
                    <button onClick={()=>deleteTask(item.id)}>delete</button>
                    <button onClick={()=>editTask(item.id)}>Edit</button>
                    
                </li>
            ))
        }
     </ul>

    </div>
  )
}

export default Todo