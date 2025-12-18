import { FaArrowRight } from "react-icons/fa6";

export default function Header() {
  return (
    <>
    <header className="w-full bg-gray-900 text-offwhite fixed z-50">
        <nav className="flex items-center justify-between max-w-[1100px] m-auto p-4">
         <a href="#" className="text-3xl font-bold">EduLab</a>

         <ul className="flex items-center gap-5 mt-2">
            <li>
                <a href="#">Home</a>
            </li>
            <li>
                <a href="#courses">Product</a>
            </li>
            <li>
                <a href="#">Pricing</a>
            </li>
            <li>
                <a href="#">Contact</a>
            </li>
         </ul>

         <div className="account flex gap-5 items-center mt-1">
            <a href="#" className="login">Login</a>
            <a href="#joinUs" className="flex items-center gap-0.5 rounded-lg bg-blue-600
             hover:bg-blue-700 transition-colors duration-200 w-23 h-9 pl-2.5 pt-[3px] text-sm"
             >JOIN US
              <span className="text-xs">  <FaArrowRight /></span>
            </a>
         </div>
        </nav>
    </header>
    </>
  )
}
