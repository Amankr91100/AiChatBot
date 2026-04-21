import { useState } from 'react'
import './App.css'
import axios from 'axios'
import Markdown from 'react-markdown'
import Loading from './loading'


function App() {
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState("")
  const [loading, setLoading] = useState(false)

  const handleQuestionChange = (e) => {
    setQuestion(e.target.value)
  }

  const handleKeyDown = (e) => {
   if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault(); // prevent new line
    handleSubmit(e);    // call your submit
   }
  };
  

   const handleSubmit =  (e) => {
    e.preventDefault()
    setLoading(true)
    axios.post(`http://localhost:8000/ask`, {question})
    .then((res) => res.data)
    .then((finalRes)=> {
      if(finalRes._status === "success"){
        setAnswer(finalRes.finalData)
        setLoading(false)
      }
    })
   }
   

  return (
    <>
       <h1 className='text-center font-bold text-4xl mb-4 bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent'>AI Chatbot</h1>
        <div className='max-w-6xl border border-gray-300 mx-auto grid grid-cols-1 md:grid-cols-[30%_auto] gap-5 p-5 bg-gradient-to-br from-white to-gray-50 rounded-lg shadow-xl'>
           <form onSubmit={handleSubmit} action="" className='shadow-lg p-4 bg-white rounded-lg border border-gray-200'>
             <textarea 
              value={question}
              onChange={handleQuestionChange}
              onKeyDown={handleKeyDown} 
              className='w-full p-3 h-64 border border-gray-300 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent' placeholder="Enter your message here..."></textarea>
             <button className='bg-gradient-to-r from-blue-600 to-purple-600 text-white w-full py-3 mt-3 rounded-md hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-md'>Generate</button>
           </form>

           <div className='border border-gray-200 bg-white rounded-lg shadow-lg'>
             <div className='h-64 text-left md:h-80 overflow-y-scroll p-3 bg-gradient-to-b from-gray-50 to-white rounded-md'>
               
               {loading ? <Loading /> : <Markdown>{answer}</Markdown>}
             </div>
           </div>
        </div>
    </>
  )
}

export default App
