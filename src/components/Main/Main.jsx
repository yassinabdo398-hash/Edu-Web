import Home from '../../pages/Home'
import Courses from '../Courses'
import Joinus from '../Joinus'
import Reviews from '../Reviews'


export default function Main() {
  return (
    <main className='w-full h-screen bg-gray-900 '>
      <Home />
      <Courses />
      <Reviews />
      <Joinus />
    </main>
  )
}
 