import React, { useState } from 'react'
import FeedbackList from './components/FeedbackList'
import Cardcomponent from './components/shared/Cardcomponent'
import Header from './components/Header'
import FeedbackStats from './components/FeedbackStats'
import Feebackform from './components/Feebackform'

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

    if(window.confirm("Are you sure")){
      setFeedback(feedback.filter(item => item.id !== id))
    }
  }

  


  return (
    <div className='container'>
      <Header text="Review App" bgColor="blue" textColor="white" />
      <Feebackform/>
      <FeedbackStats feedback={feedback}/>
   <FeedbackList feedback={feedback} handledelete = {deletefeedback}/>
   
{/* <div className ="card">Helo</div> */}
   {/* <Cardcomponent>
    <h3>hello</h3>
   </Cardcomponent> */}
   
   
    </div>
  )
}

export default App
