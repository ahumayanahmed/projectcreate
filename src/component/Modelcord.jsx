import React, { useState } from 'react';
import { toast } from 'react-toastify';

const Modelcord = ({model,cord,setCord}) => {
    const [isSubscribed, setisSubscribed]=useState(false)
    const handler=()=>{
        setisSubscribed(!isSubscribed)

    const alresdradd= cord.find(item=> item.id===model.id)
    if(alresdradd){
        toast.error("Item already exist")
        return
    }

        setCord([...cord, model])
        toast.success("Successfuly Subscribed")
         }
    return (
        <div>
            <div className='shadow-lg rounded-lg border m-5 overflow-hidden'>
                <div className='flex justify-center items-center h-56 bg-base-300'>
                    <img className='h-40 w-40 object-contain  py-1' src={model.image} alt="" />
                    <div>

                    </div>
                </div>
                <div className='p-4 space-y-3 '>
                  <h2 className='font-bold text-2xl'>{model.title}</h2> 
                  <p>{model.description}</p>
                  <div className='text-2xl font-bold '>
                    ${model.price}/month
                </div>
                <button onClick={handler} className='btn w-full bg-red-500 rounded-lg mt-5'>{isSubscribed ? "Subscribed" : "Subscribe Now"}</button>
                </div>
                
                </div>
        </div>
    );
};

export default Modelcord;