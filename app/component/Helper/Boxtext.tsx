import React from 'react'
type Props = {
    children: React.ReactNode;
}


const Boxtext = ({ children }: Props) => {
    return (
        <h1 className='w-fit border-2 px-4 rounded-lg bg-gray-100 py-1 text-[#f68967]'>

            {children}
        </h1>
    )
}

export default Boxtext