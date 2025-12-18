import { CiMap } from "react-icons/ci";
import { FaCreditCard } from "react-icons/fa";
import { FaImages } from "react-icons/fa";
import { RiStarSFill } from "react-icons/ri";
import { RiStarSLine } from "react-icons/ri";



export const cardHome = [

    {
      id: 1, 
      img: <CiMap />,
      title: "Books Library" ,
      description: "The gradual accumulation of information about atomic and small-scale behaviour..." ,
      color: "#E74040" , bgColor: "#FFDCD1"
    } ,

    {
      id:2, 
      img: <FaImages /> ,
      title: "Market Analysis",
      description: "The gradual accumulation of information about atomic and small-scale behaviour..." ,
      color: "#2DC071" ,
       bgColor: "#B9EAA8"
      } ,

      {
        id: 3,
        img: <FaCreditCard />,
        title: "50+ online courses",
        description: "The gradual accumulation of information about atomic ano small-scale behaviour...",
        color: "#23A6F0" ,
        bgColor:"#B2E3FF"
      }
  ] 


  export const cardCourses = [
        {
            id : 1 ,
            img : "https://gravitateone.com/wp-content/uploads/2019/12/Style-Guide-Company.jpg" ,
            name : "Graphic Design" , 
            rate : "4.5" , 
            title : "UI & UX Design" , 
            description : "Unlock your creativity with our UI & UX course! Learn essential design. principles, master industry-leading tool and create stunning visuals to bring your ideas to life." ,
            sales : "80 sales" ,
            oldPrice : "$13.99" ,
            newPrice : "$7.55",
            time : "22h 30mins" ,
            lessons : "65 lessons"  ,
            url : "https://www.youtube.com/watch?v=8GofoyfO3TA&list=PLpKyNBYcYNJec4bUTVZUqxBQF5ezd96RT"
        } ,
        {
            id : 2 ,
            img : "https://img-cdn.inc.com/image/upload/f_webp,c_fit,w_1920,q_auto/images/panoramic/getty_497054780_122484.jpg" ,
            name : "Web Developer" , 
            rate : "4.5" , 
            title : "Project Design" , 
            description : "Transform ideas into actionable plans with our PROJECT DESIGN course! Learn to structure, organize and execute projects effectivly. " ,
             sales : "160 sales" ,
            oldPrice : "$15.99" ,
            newPrice : "$9.75",
            time : "30h 30mins" ,
            lessons : "115 lessons"  ,
            url : "https://www.youtube.com/watch?v=ihRRf3EjTV8&list=PLYyqC4bNbCIdSZ-JayMLl4WO2Cr995vyS"
        } ,
        {
            id : 3 ,
            img : "https://divbyte.com/wp-content/uploads/2019/02/html-css.png",
            name : "Web Developer" , 
            rate : "4.5" , 
            title : "HTML & CSS" , 
            description : "Build the foundation of web development with our HTML & CSS course! Learn to create stunning responsive websites and execute projects effectivly." ,
             sales : "280 sales" ,
            oldPrice : "$10.79" ,
            newPrice : "$5.55",
            time : "12h 14mins" ,
            lessons : "90 lessons"  ,
            url : "https://www.youtube.com/watch?v=aHzw_8wWl48"
        } ,
    ]

    export const cardReview = [
      
      {
        id : 1 ,
        rate : [<RiStarSFill /> , <RiStarSFill /> , <RiStarSFill /> , <RiStarSFill /> , <RiStarSFill />] , 
        review : "This course exceeded my expectations! The content was well-organized, the explanations were clear, and the hands-on projects helped me build real-world skills. Highly recommend it to anyone looking to learn!" ,
        img : "https://upload.wikimedia.org/wikipedia/commons/4/48/Outdoors-man-portrait_%28cropped%29.jpg" ,
        name : "Mohamed Ahmed" ,
        job : "Software Engineer"
      } ,

      {
        id : 2 ,
         rate : [<RiStarSFill /> , <RiStarSFill /> , <RiStarSFill /> , <RiStarSFill /> , <RiStarSLine />] ,
        review : "This course exceeded my expectations! The content was well-organized, the explanations were clear, and the hands-on projects helped me build real-world skills. Highly recommend it to anyone looking to learn!" , 
        img : "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500" ,
        name : "Amr Salah" ,
        job : "Developer"
      } ,

      {
        id : 3 ,
         rate : [<RiStarSFill /> , <RiStarSFill /> , <RiStarSFill /> , <RiStarSFill /> , <RiStarSFill />] ,
        review : "This course exceeded my expectations! The content was well-organized, the explanations were clear, and the hands-on projects helped me build real-world skills. Highly recommend it to anyone looking to learn!" , 
        img : "https://smedan.gov.ng/wp-content/uploads/2024/03/smedan_wib2-2-735x1024.jpg" ,
        name : "Noha Mohsen" ,
        job : "Graphic Designer"
      } 
    ]
 
