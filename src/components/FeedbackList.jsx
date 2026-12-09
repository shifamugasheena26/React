import React ,{useContext, useState} from 'react'
import FeedbackItems from './FeedbackItems'
import FeedbackContext from '../context/FeedbackContext'


// const FeedbackList = ({feedback,handledelete}) => {
const FeedbackList = () => {

   // const x = useContext(FeedbackContext)
   // console.log(x.feedback) instead we use like below

   const {feedback} = useContext(FeedbackContext);


   //check one condition
  if(feedback.length === 0) return <h1>there is no item</h1>

  return (
     feedback.map((item) => (
      //   <FeedbackItems key={item.id} item={item} handledelete={handledelete}/>
           <FeedbackItems key={item.id} item={item} />  
   ))
  
  )
}

export default FeedbackList
