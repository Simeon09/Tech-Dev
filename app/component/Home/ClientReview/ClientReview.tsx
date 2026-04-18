import React from 'react'
import ClientReviewCard from './ClientReviewCard'

const ClientReview = () => {
    return (
        <div className='pb-16 pt-16 bg-gray-100'>

            <h1 className='text-center text-2xl text-blue-950 font-bold'>What Our Happy Client Says </h1>

            <p className='text-center mt-3  font-medium text-grey-700 w-[90%] mx-auto sm:w-[70%] md:w-[50%]'>
                Lorem ipsum dolor sit amet consectetur
                adipisicing elit.
                Totam id eos, rem nihil laboriosam quas, !
            </p>
            <div className=' grid grid-cols-1 lg:grid-cols-2 gap-4 items-center mt-16 w-[80%] mx-auto'>
                <div>
                    {/* card */}
                    <ClientReviewCard image="/image/u1.jpg" name="jessica" ratings="4.7" />
                </div>
                <div>
                    {/* card */}
                    <ClientReviewCard image="/image/u2.jpg" name="Austin" ratings="4.7" />
                </div>
                <div>
                    {/* card */}
                    <ClientReviewCard image="/image/u3.jpg" name="Bolu" ratings="4.7" />
                </div>
                <div>
                    {/* card */}
                    <ClientReviewCard image="/image/u4.jpg" name="Roda " ratings="4.7" />
                </div>

            </div>
        </div>
    )
}

export default ClientReview