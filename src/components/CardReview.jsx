

export default function CardReview({ rate , review , img , name , job }) {
  return (
    <div className='w-1/4 mt-12 shadow-m rounded-lg'>
        <div className="w-full ml-20 mt-5 flex text-center mb-2 text-xl gap-0.5 text-amber-400">{rate}</div>
        <div className="rev space-y-3 p-4">
            <p className="pl-2">{review}</p>  
            <div className="flex items-center justify-around mt-5">
                <img src={img} className="w-18 h-18 rounded-full shrink-0 object-cover  " alt="" />
                <div>
                    <h3 className="text-blue-500 text-md">{name}</h3>
                    <h2 className="font-bold">{job}</h2>
                </div>
            </div>
        </div>
    </div>
  )
}
