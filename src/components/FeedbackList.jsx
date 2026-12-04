import React ,{useState} from 'react'
import FeedbackItems from './FeedbackItems'

const FeedbackList = ({feedback,handledelete}) => {
 handledelete(123)
  return (

   
     feedback.map((item) => (
        <FeedbackItems key={item.id} item={item} handledelete={handledelete}/>
     ))
  
  )
}

export default FeedbackList
