import React, { useState } from 'react'

export default function TodoList() {

    const [todo , setTodo ]=useState([]);
    const [text , setText]=useState("");
    const [editIndex , setEditIndex]=useState(null);

    const handleClick=()=>{

        if(text.trim()==="") return;

        if(editIndex !== null){
            const updatedTodos = todo.map(item=>
                item.id === editIndex ? {...item,text} :item
            );
            setTodo(updatedTodos);
            setEditIndex(null);
        }else{
             setTodo([...todo , {id:Date.now() , text, completed:false}]);
        }    
        setText("");   
    } 

    const handleEdit=(item)=>{ 
        setText(item.text);
        setEditIndex(item.id)
    }

    const handleDelete=(id)=>{
       setTodo(todo.filter(item => item.id !== id));
    }

    const toggleComplete=(id)=>{
         setTodo(todo.map(item=>
            item.id === id?{...item,completed :!item.completed} :item
         ));
    }

  return (
    <div className='pt-10 flex flex-col items-center gap-5 bg-blue-200 w-screen h-screen'>
        <h1 className='flex justify-center text-3xl'>TO-DO List</h1>
        <div className='flex  gap-4'>
            <input type="text" placeholder='Add Todo...' value={text} onChange={(e)=>setText(e.target.value)}
              className='border-2 border-black px-3 py-2 rounded-md w-96'/>
            <button className='bg-green-400 px-3 py-1 text-white font-bold rounded-md' 
            onClick={handleClick}>
                {editIndex !== null ? "Update":"Add"}
            </button>
        </div>

        <div className='flex flex-col gap-2'>
            {
                todo.map((item)=>{
                    return (
                        <div key={item.id} className='flex justify-between items-center bg-white rounded-md w-96 py-2 px-3'>
                            <p className={`capitalize cursor-pointer ${item.completed ?"line-through text-gray-500":""}`} 
                               onClick={()=>toggleComplete(item.id)}>
                                {item.text}
                            </p>
                           <div className='flex justify-between gap-3'>
                             <button 
                               className='bg-yellow-300 px-2 py-1  rounded-md font-semibold'
                               onClick={()=>handleEdit(item)}>
                               Edit
                            </button>
                             <button 
                               className='bg-red-300 px-2 py-1  rounded-md font-semibold'
                               onClick={()=>handleDelete(item.id)}>Delete</button>
                           </div>
                        </div>
                    )
                })
            }
        </div>

    </div>
  )
}
