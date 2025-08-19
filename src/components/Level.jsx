import React from 'react'

const Level = ({level}) => {
  return (
    <div className='w-4/5 h-[5px] bg-gray-700 rounded-[10px]' >
        <div className={`h-full bg-green-600 rounded-[10px]`} style={{width: level+'%'}}></div>
    </div>
  )
}

export default Level