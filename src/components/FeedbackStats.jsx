import React from 'react'
import FeedbackContext from '../context/FeedbackContext'
import { useContext } from 'react';
// const FeedbackStats = ({feedback}) => {
 const FeedbackStats = () => {

     const {feedback} = useContext(FeedbackContext);

  return (
    <div style ={{margin:"10px 0px "}}>
    <h3>length({feedback.length})</h3>
    </div>
  )
}

export default FeedbackStats
