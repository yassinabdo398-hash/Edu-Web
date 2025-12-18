import { FaStar } from "react-icons/fa";
import { IoMdAlarm } from "react-icons/io";
import { FaBookOpen } from "react-icons/fa";
import { MdNavigateNext } from "react-icons/md";



export default function CoursesCard({ img ,name , rate , title , description , sales ,oldPrice ,newPrice ,time, lessons , url}) {
  return (
    <div className='w-1/4 mt-5 shadow-2xl relative h-fit rounded-lg '>
        <img className='rounded-t-xl object-contain h-50 w-full' src={img} alt="" />
        <div className="details p-3 space-y-2">
            <div className="flex justify-between">
            <p className='text-blue-500 text-sm inline-block'>{name}</p>
            <div className="rate flex items-center gap-1 bg-black w-15 h-7 rounded-2xl pl-1.5">
                <FaStar className="text-amber-400" />
                <span className="text-offwhite">{rate}</span>
            </div>
        </div>
        <h2 className="font-bold">{title}</h2>
        <p className="text-sm  text-gray-400 ">{description}</p>
        <span className="inline-block absolute top-3 left-3 bg-red-600 text-offwhite rounded-md  w-15 text-center text-sm">Sale</span>
        <span className="inline-block">{sales}</span>
        <div className="price flex gap-2">
            <span className="inline-block line-through text-gray-500">{oldPrice}</span>
            <span className="inline-block text-green-500">{newPrice}</span>
        </div>
        <div className="flex items-center gap-5">
            <span className="flex items-center gap-1 text-gray-400"><IoMdAlarm className="text-blue-500" /> {time}</span>
            <span className="flex items-center gap-1 text-gray-400"><FaBookOpen className="text-blue-500" /> {lessons}</span>
        </div>
        <a className="text-blue-500 bg-white hover:bg-gray-100 transition-colors duration-200 pl-5.5 rounded-2xl border border-blue-500 flex items-center h-9 cursor-pointer mt-3 w-35 " href={url}>Learn more <MdNavigateNext /></a>
        </div>
    </div>
  )
}
