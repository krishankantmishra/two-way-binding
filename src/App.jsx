import { useState } from "react"

const App = () => {

  const [user, setUser] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">Contact Form</h1>
        <form className="space-y-4" onSubmit={((e)=>{
          e.preventDefault()
          
          setUser('')
          setEmail('')
          setMessage('')
        })}>
          <div className="form-group">
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Name:</label>
            <input 
              id="name"
              type="text" 
              placeholder="Enter your name" 
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              require
              value={user}
              onChange={((e)=>{
                setUser(e.target.value)
              })}
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email:</label>
            <input 
              id="email"
              type="email" 
              placeholder="Enter your email" 
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={email}
              onChange={(e)=>{
                setEmail(e.target.value)
              }}
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message:</label>
            <textarea 
              id="message"
              placeholder="Enter your message" 
              rows="4"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              value={message}
              onChange={(e)=>{
                setMessage(e.target.value)
              }}
            ></textarea>
          </div>
          
          <button 
            type="submit"
            className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-200"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  )
}

export default App
