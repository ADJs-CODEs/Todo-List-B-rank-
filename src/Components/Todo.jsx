import todoImage from '../assets/todo_icon.png';
import TodoList from './TodoList.jsx';
import { useState, useEffect, useRef } from 'react';
const Todo = () => {
  const [inputText, setInputText] = useState('')
  const [todoArray, setTodoArray] = useState(localStorage.getItem('todoArray') ? JSON.parse(localStorage.getItem('todoArray')) : []);
  const scrollRef = useRef(null);

  const textInput = (event) => {
    return (
      setInputText(event.target.value.trim())

    );
  }
  const add = () => {
    if (inputText.length === 0) { return null; }

    const newTodoArray = {
      id: crypto.randomUUID(),
      text: inputText,
      isCompleted: false
    };
    setTodoArray((prev) => [...prev, newTodoArray]);
    setInputText('')
  }

  const deleteButton = (id) => {
    setTodoArray((prev) => {
      return (prev.filter((todo) => todo.id !== id));

    })
  }

  const toggle = (id) => {
    setTodoArray((prev) => {
      return prev.map((todo) => {
        if (todo.id === id) {
          return { ...todo, isCompleted: !todo.isCompleted }
        }
        return todo;
      })
    })
  }

  const keyDown = (event) => {
    if (event.key === 'Enter') {
      add();
    }
    else if (event.key === 'Escape') {
      setInputText('')
    }
  }

  useEffect(() => {
    const containerElem = scrollRef.current;
    if (containerElem) {
      containerElem.scrollTop = containerElem.scrollHeight;
    }
  }, [todoArray])


  useEffect(() => {
    localStorage.setItem('todoArray', JSON.stringify(todoArray));
  }, [todoArray])

  return (
    <div className="bg-white place-self-center w-11/12 max-w-md
     p-7 flex flex-col  rounded-xl h-screen">
      <div className='flex items-center gap-2 mt-7'>
        <img className='w-8' src={todoImage} alt="todoImage" />
        <h1 className='text-3xl font semibold'> 'To-Do List'</h1>
      </div>


      <div className='flex my-7 items-center bg-gray-200 rounded-full'>
        <input className='bg-transparent border-0 outline-none flex-1 h-14 pl-6 pr-2
        placeholder: text-slate-600' onKeyDown={keyDown} onChange={textInput} value={inputText} type="text" placeholder='Add your task' />
        <button
          className='border-none rounded-full bg-orange-600
        w-32 h-14 text-white text-lg font-medium
        cursor-pointer'
          onClick={add}
        >Add +</button>
      </div>


      <div ref={scrollRef} className='overflow-y-scroll [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none]'>
        {todoArray.map((item) => {
          return (
            <TodoList
              key={item.id}
              text={item.text}
              isCompleted={item.isCompleted}
              id={item.id}
              deleteButton={deleteButton}
              toggle={toggle}
            />
          );
        })}
      </div>

    </div>
  )
}

export default Todo
