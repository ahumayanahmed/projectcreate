import React, { use } from 'react';
import Modelcord from './Modelcord';

const Models = ({modelPromis,cord,setCord}) => {
    const models= use(modelPromis)
    console.log(models)


    return (
        <div className='py-10 w-[80%] mx-auto'>
            <div className='text-center'>
                <h2 className='text-5xl  font-bold'>Chose Your AI Model</h2>
            <p className='text-2xl '>One Subscribe give your access fonter AI models</p>

            </div>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4 '>
                {models.map((model)=> (
                   <Modelcord 
                   key={model.id}
                   model={model}
                   cord={cord}
                   setCord={setCord}
                   />

                )
            )}
        </div>
            </div>
    );
};

export default Models;