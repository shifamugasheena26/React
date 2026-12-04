import React, { useState } from 'react'
import FeedbackList from './components/FeedbackList'
import FeedbackItems from './components/FeedbackItems'

const App = () => {
  
  const [feedback , setFeedback] = useState([
    {
      id:1,
      text:"This is a sample text 1"
    },
    {
      id:2,
      text:"This is a sample text 2"
    },
    {
      id:3,
      text:"This is a sample text 3"
    },
  ])
  
  const deletefeedback = (id) => {
    console.log(id);
  }
  return (
    <div>
   <FeedbackList feedback={feedback} handledelete = {deletefeedback}/>
    </div>
  )
}

export default App
