import { useState } from "react"
import { findNthPrime } from "../utils/helper";

const Demo = () => {
    const [text,setText] = useState(0);
    const primes = findNthPrime(text)
  return (
    <div className=' h-96 w-96 p-2 m-4 border border-black'>
      {/* <div>
        <input className="border border-black" type='number' 
        value={text} onChange={(e)=>setText(e.target.value)} placeholder="enter a number...">
        </input>
        <h1 className="m-4 p-4">nth Prime : {primes}</h1>
      </div> */}
    </div>
  )
}

export default Demo
