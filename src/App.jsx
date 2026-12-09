import React, { useState } from 'react'
import FeedbackList from './components/FeedbackList'
import Cardcomponent from './components/shared/Cardcomponent'
import Header from './components/Header'
import FeedbackStats from './components/FeedbackStats'
import Feebackform from './components/Feebackform'

const App = () => {
  
  // const [feedback , setFeedback] = useState([
  //   // {
  //   //   id:1,
  //   //   text:"This is a sample text 1"
  //   // },
  //   // {
  //   //   id:2,
  //   //   text:"This is a sample text 2"
  //   // },
  //   // {
  //   //   id:3,
  //   //   text:"This is a sample text 3"
  //   // },
  // ])
  
  // const addFeedback = (newFeedback) => {
  //   //ui la show aganu
  //   setFeedback([newFeedback,...feedback])
  //   //Why we use spread operator direct ah state ah change panna mudiyathu
  //   // feedback.push(newFeedback); console la agum ui la agathu
  //   console.log(newFeedback); //console la show aagum 
  // }
  // const deletefeedback = (id) => {

  //   if(window.confirm("Are you sure")){
  //     setFeedback(feedback.filter(item => item.id !== id))
  //   }
  
  // }

  


  return (
    <div className='container'>
      <Header text="Review App" bgColor="blue" textColor="white" />
      {/* <Feebackform handleAdd ={addFeedback}/> */}
            <Feebackform/>
      {/* <FeedbackStats feedback={feedback}/> */}
            <FeedbackStats/>
   {/* <FeedbackList feedback={feedback} handledelete = {deletefeedback}/> */}
      {/* <FeedbackList handledelete = {deletefeedback}/> */}
            <FeedbackList />
{/* <div className ="card">Helo</div> */}
   {/* <Cardcomponent>
    <h3>hello</h3>
   </Cardcomponent> */}
   
   
    </div>
  )
}

export default App
