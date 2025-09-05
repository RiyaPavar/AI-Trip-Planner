import React from 'react'
import { Suggestion } from "../../components/Hero";
function EmptyBoxState({onselectOption}:any) {
  return (
    <div className='mt-7'>
        <h2 className='font-bold text-3xl text-center'>Start Planning new <strong className='text-primary'> trip </strong> using AI </h2>
        <p className='text-center text-gray-400 mt-2'>Discover personalize travel itineraries, find the best destination, and plan your dream vacation effortlessly with the power of AI.
            Let our smart assistant do the hard work by you enjoy the journey.</p>
            <div className='flex flex-col gap-5 mt-7'>
                      {Suggestion.map((Suggestion, index) => (
                        <div key={index} 
                        onClick={() => onselectOption(Suggestion.title)}
                        className='flex items-center gap-2 border rounded-xl p-3 cursor-pointer hover:border-primary hover:text-primary'>
                          {Suggestion.icon}
                          <h2 className='text-lgl'>{Suggestion.title}</h2>
                        </div>
                          ))}
                    </div>
    </div>
  )
}
export default EmptyBoxState



