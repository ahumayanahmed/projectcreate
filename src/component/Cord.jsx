import { X } from "lucide-react";
import { toast } from "react-toastify";


const Cord = ({ cords,setCord }) => {

const totalprice = cords.reduce((sum,item)=> sum+item.price,0)
    const payment= ()=>{
        setCord([])
    }

const delatehandeler=(item)=>{
    const remove=cords.filter(delid=> delid.id!==item.id)
    setCord(remove)
    toast.success("Successfuly Remove from Cart")
}

  return (
    <div className='w-[80%] mx-auto mt-10'>
      <h2 className='text-2xl font-bold text-center'>Our Cords</h2>
      {
        cords.length === 0 ? <p className="mt-10 flex justify-center items-center text-2xl h-56 border bg-amber-50">Cart is empty</p>: <div>
            {/* Grid layout */}
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4'>
        
        {cords.map((item, index) => (
          <div key={index} className='shadow-lg rounded-lg border overflow-hidden'>
            
            <div className='flex justify-center items-center h-56 bg-base-300'>
              <img
                className='h-40 w-40 object-contain py-1'
                src={item.image}
                alt=""
              />
            </div>

            <div className='p-4 space-y-3'>
              <h2 className='font-bold text-2xl'>{item.title}</h2>
              <p>{item.description}</p>

              <div className="flex">
                <div className='text-2xl font-bold'>
                ${item.price}/month
                <button onClick={()=>delatehandeler(item)} className="btn rounded-full gap-2 btn-error">
                    <X></X>
                </button>
              </div>
              </div>
            </div>

          </div>
        ))}

      </div>
     
    <div className='flex justify-between text-2xl font-bold mt-5 bg-base-200'>
        <h1 className=''>
            Total Price:
        </h1>
        <p>{totalprice}</p>
    </div>
            <button onClick={payment} className="mt-10 btn w-full text-white bg-red-500 rounded-lg">Proceed to Checkout</button>
             </div>

      }

       
      
    

    </div>
  );
};

export default Cord;