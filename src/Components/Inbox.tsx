import { Ellipsis, InboxIcon, Megaphone, Menu, SquarePen, Trash } from 'lucide-react'
import React from 'react'

const Inbox = ({ name, func, deletefunc, editfunc }: { name: string; func: () => { task: string; status: string }[]; deletefunc: (index: number) => void; editfunc: (index: number) => void }) => {
   
    
    return (
        <>
              <div className='bg-black w-[300px] rounded-b-2xl h-[400px] overflow-scroll [&::-webkit-scrollbar]:hidden  overflow-x-hidden  '>
                      <h1 className='bg-black text-xl font-semibold text-white w-[300px] h-[50px] pt-[10px] pl-[30px]  h-[30px] rounded-t-3xl fixed top-34.5 pt-[5px] '>
                        {name} Tasks
                      </h1>
                      <div className='flex flex-col gap-[10px]  items-center  '>
                        {func().map((item, index) => (
                          <div className='pt-[10px] w-[250px] flex flex-col ' key={index}>
                            <h3 className='bg-neutral-800 text-gray-300 p-[10px] pl-[15px] flex justify-around items-center rounded-md'>{item.task}
                              <div className='flex gap-[5px]'>
                                <button onClick={() => editfunc(index)} className=' text-white p-2 rounded-full '>
                                  <SquarePen size={20} /> 
                                </button>
                                <button onClick={() => deletefunc(index)} className='text-white p-2 rounded-full '>
                                  <Trash size={20} /> 
                                </button>  </div>
                            </h3>
            
                          </div>
                        ))}
                      </div>
                    </div>




















                
                

        </>
    )
}

export default Inbox
