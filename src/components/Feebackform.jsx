import React, { use, useState } from 'react'
import Cardcomponent from './shared/Cardcomponent'
import Button from './shared/Button'

const Feebackform = () => {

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
        setMessage();
        setBtnDisabled(false)
      }
   }
  return (
    <Cardcomponent>
        <h3> Add Your Review</h3>

        <form>
            <div className='input-group'>
                <input type = "text" placeholder='Enter your ideas' onChange={handleTextChange}      ></input>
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
