import React from 'react'
import Link from 'next/link'
import { navLinks } from '@/constant/constant'
import { CgClose } from 'react-icons/cg'
type props = {
    showNav: boolean;
    closeNav: () => void;
}

const Mobile = ({ closeNav, showNav }: props) => {
    const navOpen = showNav ? 'translate-x-0' : 'translate-x-[-100%]'
    return (
        <div>
            {/* Overlay */}
            <div className={`fixed ${navOpen} inset-0 transform transition-all duration-500 z-[1002] bg-black opacity-70 w-full h-screen`}></div>
            <div className={`text-white fixed ${navOpen} justify-center flex flex-col h-full transform transition-all duration-500 delay-300 w-[80%] sm:w-[60%] bg-blue-500 space-y-6  z-[1050] `}>
                {/* Navlinks  */}
                {navLinks.map((link) => {
                    return <Link key={link.id} href={link.url}>
                        <p className='text-white ml-12 w-fit text-[20px] border-b-[1.5px] pb-1 border-white sm:text-[30px]'>{link.label}</p>

                    </Link>
                })}
                {/* Closebuger */}
                <CgClose onClick={closeNav} className=' absolute right-[1.4rem] top-[0.7rem] sm:w-8 sm:h8 w-6 h-6' />

            </div>

        </div>
    )
}

export default Mobile 