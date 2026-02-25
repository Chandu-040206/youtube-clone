import React from 'react'
import Button from './Button'

const ButtonList = () => {

  const list = ["All","Cricket","Gaming","Songs","Cinema","Dance","Music","Watched","Comedy","Viral"];

  return (
    <div className='flex gap-5 ml-12'>

      {list.map((item,index)=>(
        <Button key={index} name={item}/>))}
    </div>
  )
}

export default ButtonList
