import React, { useContext } from 'react'
import { FaEdit } from "react-icons/fa";
import { FaTrash } from "react-icons/fa";
import Cardcomponent from './shared/Cardcomponent';

import FeedbackContext from '../context/FeedbackContext';
// const FeedbackItems = ({item ,handledelete}) => {
  const FeedbackItems = ({item}) => {
// console.log(item)

const {deleteFeedback}= useContext(FeedbackContext)
  return (
    // <div className = 'card'>
    //     <div className='card-wrapper'>
    //      <h4>{item.text}</h4>
    //      <div>
    //         <div className='edit'><FaEdit color="Green" onClick={()=> alert("Edit")}/></div>
    //         <div className='delete'><FaTrash color="red" onClick={()=> handledelete(item.id)}/></div>
    //      </div>
    //     </div>
    // </div>
    <Cardcomponent>
      <div className='card-wrapper'>
         <h4>{item.text}</h4>
         <div>
            <div className='edit'><FaEdit color="Green" onClick={()=> alert("Edit")}/></div>
            <div className='delete'><FaTrash color="red" onClick={()=> deleteFeedback(item.id)}/></div>
        </div> 
        </div>
    </Cardcomponent>
  )
}


export default FeedbackItems
