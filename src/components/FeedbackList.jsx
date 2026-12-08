import React ,{useContext, useState} from 'react'
import FeedbackItems from './FeedbackItems'
import FeedbackContext from '../context/FeedbackContext'


const FeedbackList = ({feedback,handledelete}) => {

   // const x = useContext(FeedbackContext)
   // console.log(x.feedback) instead we use like below

  return (

   
     feedback.map((item) => (
        <FeedbackItems key={item.id} item={item} handledelete={handledelete}/>
     ))
  
  )
}

export default FeedbackList
