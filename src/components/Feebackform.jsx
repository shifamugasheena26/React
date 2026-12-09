import React, { useState } from 'react'
import Cardcomponent from './shared/Cardcomponent'
import Button from './shared/Button'
import { v4 as uuidv4 } from 'uuid';
import FeedbackContext from '../context/FeedbackContext';
import { useContext } from 'react';

// const Feebackform = ({handleAdd}) => {
  
const Feebackform = () => {
  const {addFeedback} = useContext(FeedbackContext);
   //state add
   const[text , setText] = useState("");
   const[btnDisabled, setBtnDisabled] = useState(true);
   const[message, setMessage] = useState("");
    
   const handleTextChange = (e) => {
    // console.log(e.target.value); type panna panna console la show agum'
    //start la iruka space remove panna
    const trimmedText = e.target.value.trimStart();
      //  console.log(trimmedText);

      let inputText ="";
      if(trimmedText.length < 10){
        inputText = "Character must be atleast 10";
        setMessage(inputText);
        setBtnDisabled(true);
      }
      else{
        setMessage("");
        setBtnDisabled(false)
      }
setText(trimmedText);
      
   }
   const handleSubmit = (e) => {
    e.preventDefault();
    // console.log(text);

    const newFeedback = {
      id:uuidv4(),
      // text:text
      text //same as above text:text key value
    }
    // handleAdd(newFeedback);
    addFeedback(newFeedback);
    //once type pani submit kudutha clear (reset) aganu
    setText("");
    setBtnDisabled(true)

    // handleAdd(text);
    // console.log(uuidv4());
    //namma kudukura submit string ku oru id varum atha obj ah return panna 
    // the above step newFeedback
   }
  return (
    <Cardcomponent>
        <h3> Add Your Review</h3>

        <form onSubmit={handleSubmit}>
            <div className='input-group'>
                <input type = "text" placeholder='Enter your ideas' onChange={handleTextChange}   value = {text} ></input>
                {/* <button className='btn btn-primary'>send</button>
                 */}
                 <Button version="primary" type="submit" isDisabled={btnDisabled}>
                  send
                 </Button>
            </div>

            {/* <p className='message'>Text must be atleast 10 character</p> */}
            <p className='message'>{message && message}</p>
        </form>
    </Cardcomponent>
  )
}

export default Feebackform
