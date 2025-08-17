 import React from 'react'
import Addtodo from './components/Addtodo'
 
import Todos from './components/Todos'
 
 
 const App = () => {
   return (
     <>
       <h1 className='bg-zinc-500 pl-12 text-xl font-bold items-'>learn about redux tool</h1>

           <Addtodo/>
           <Todos/>
        </>

   )
 }
 
 export default App
 