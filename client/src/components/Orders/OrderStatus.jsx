import React from 'react'
import { FaCircleCheck } from 'react-icons/fa6'
import { MdOutlineRadioButtonUnchecked } from 'react-icons/md'

const OrderStatus = ({ status, time, isDone }) => {
  return (
    <article className="flex flex-col gap-2 mb-6 items-center">
      <div
        className={`h-[6px] w-full rounded ${
          isDone ? 'bg-green-500' : 'bg-gray-300'
        }`}
      ></div>

      <div className="flex items-center gap-2 mt-2">
        {isDone ? (
          <FaCircleCheck className="text-green-500 " />
        ) : (
          <MdOutlineRadioButtonUnchecked className="text-gray-500" />
        )}
        <div className="flex flex-col">
          <h4>{status}</h4>
          <p>{time}</p>
        </div>
      </div>
    </article>
  )
}

export default OrderStatus
