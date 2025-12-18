import SectionHeader from './SectionHeader'
import CoursesCard from './CoursesCard'
import {cardCourses} from './CardInfo'

export default function Courses() {

  return (
    <section className='w-3/4 m-auto mt-15' id='courses'>
        <div>
            <SectionHeader title="Make online education acessible " 
            description="Education is the most powerful tool to unlock potential, ignite curiosity, and shape a brighter future. At our platform, we believe in making learning accessible, engaging, and transformative, empowering students to achieve their dreams and build the skills they need for success in an ever-changing world." />
        </div>

      
      <div className='flex justify-between'>
          {cardCourses.map((card)=>{
            const { id , img , name , rate , title , description , sales ,oldPrice ,newPrice ,time, lessons , url} = card ;
            return (
            <CoursesCard key={id} img={img} name={name} rate={rate} rare title={title} description={description} sales={sales} oldPrice={oldPrice} newPrice={newPrice} time={time} lessons={lessons} url={url}/> 
        )
        })}
      </div>
    </section>
  ) 
}
