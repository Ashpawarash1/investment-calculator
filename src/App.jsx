import Header from './components/Header'
import Results from './components/Results';
import UserInput from './components/UserInput'
import { useState } from 'react'
function App() {

  const [userInput, setUserInput] = useState({
    initialInvestment: 5000,
    annualInvestment: 3000,
    expectedReturn: 7,
    investmentDuration: 10
   })

     function handleChange(inputIdentifier, newValue) {
    setUserInput((prevInput) => {
        return {
            ...prevInput,
            [inputIdentifier]: +newValue
        };
    });
   }


  return (
    <>
   <Header />
   <UserInput userInput={userInput} onChange={handleChange} />
   <Results userInput={userInput} />
   </>
  )
}

export default App
