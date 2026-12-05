import React, { useState } from 'react'
import Cardcomponent from './shared/Cardcomponent'

const Feebackform = () => {

   
    
  return (
    <Cardcomponent>
        <h3> Add Your Review</h3>

        <form>
            <div className='input-group'>
                <input type = "text" placeholder='Enter your ideas'></input>
                <button className='btn btn-primary'>send</button>
                
            </div>

            <p className='message'>Text must be atleast 10 character</p>
        </form>
    </Cardcomponent>
  )
}

export default Feebackform
