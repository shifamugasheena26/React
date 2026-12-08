//1-react la inbuilt ah context irukum so import pandrom
import { createContext , useEffect , useState } from "react";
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

      return (
        <FeedbackContext.Provider value ={{feedback}}>
            {children}
        </FeedbackContext.Provider>
      )
}
//provider ah app mela call pannanu app main.jsx la iruku
//main.jsx la import pannanu


export default FeedbackContext;
