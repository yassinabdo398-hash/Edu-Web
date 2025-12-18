import SectionHeader from './SectionHeader'
import CardReview from './CardReview'
import {cardReview} from './CardInfo'

export default function Reviews() {
  return (
    <section className='w-3/4 m-auto mt-15'>
        <div>
            <SectionHeader 
            title="Each and every client is important" 
            description="Discover what our students are saying in the reviews section! Real feedback from learner whp have experience and benefited from our courses."
            />
        </div>

        <div className='flex justify-between gap-3'>
    {cardReview.map((card)=>{
                const { id , img , name , review , job , rate } = card ;
                return (
                <CardReview key={id} img={img} name={name} review={review} job={job} rate={rate} /> 
            )
            })}
       
        </div>
    </section>
)
}
