//1-react la inbuilt ah context irukum so import pandrom
import { createContext , useEffect , useState } from "react";
import { v4 as uuidv4 } from 'uuid';


//2-create context
const FeedbackContext = createContext();
//3-create provider athula oru arr of obj set pandrom
export const FeedbackProvider = ({children}) => {
    const [feedback , setFeedback] = useState([
        {
          id:1,
          text:"This is a sample text from context 1"
        },
        {
          id:2,
          text:"This is a sample text from context 2"
        },
        {
          id:3,
          text:"This is a sample text from context 3"
        },
      ])
      //provider ah app ku mela structure pannanu



        const addFeedback = (newFeedback) => {
    //ui la show aganu
    setFeedback([newFeedback,...feedback])
    //Why we use spread operator direct ah state ah change panna mudiyathu
    // feedback.push(newFeedback); console la agum ui la agathu
    console.log(newFeedback); //console la show aagum 
  }
  const deletefeedback = (id) => {

    if(window.confirm("Are you sure")){
      setFeedback(feedback.filter(item => item.id !== id))
    }
  
  }
      return (
        <FeedbackContext.Provider value ={{feedback,addFeedback,deletefeedback}}>
            {children}
        </FeedbackContext.Provider>
      )
}
//provider ah app mela call pannanu app main.jsx la iruku
//main.jsx la import pannanu


export default FeedbackContext;
