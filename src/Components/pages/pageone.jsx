import {Swiper, SwiperSlide} from 'swiper/react'
import {Autoplay, Pagination} from 'swiper/modules'
import 'swiper/css';
import 'swiper/css/pagination';
import { useState } from 'react';
import { FaVideo } from 'react-icons/fa';
import { BsEasel2Fill } from "react-icons/bs";
import { BsBookFill } from "react-icons/bs";
import { BsClipboardCheckFill } from "react-icons/bs";
import { ArrowRight } from 'lucide-react';
import { IoMagnetSharp } from "react-icons/io5";
import { FaUserDoctor } from "react-icons/fa6";
import { MdOutlineGrass } from "react-icons/md";
import { BiLogoPlayStore } from "react-icons/bi";
import { FaApple } from "react-icons/fa6";
import { FaYoutube } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa6";

const slides = [
    'Banner1.webp',
    'Banner2.webp',
    'Banner3.webp',
    'Banner4.webp',
    'Banner5.webp',
]

const students = [
    {name : "Tanmay", course : "Online Classroom Course", exam : "NEET UG \'25", result : "AIR 74", category : "NEET", img : "dummy_human.webp"},
    {name : "Aritro", course : "Online Classroom Course", exam : "JEE Adv. \'25", result : "AIR 704", category : "JEE", img : "dummy_human.webp"},
    {name : "Shyam", course : "Online Classroom Course", exam : "IESO \'25", result : "Silver 🥈", category : "CLASSES 6-10", img : "dummy_human.webp"},
    {name : "Talish", course : "Online Classroom Course", exam : "CBSE 10th \'25", result : "99.5%", category : "CLASSES 6-10", img : "dummy_human.webp"},
    {name : "Shivam", course : "Online Classroom Course", exam : "NEET UG \'25", result : "AIR 69", category : "NEET", img : "dummy_human.webp"},
    {name : "Ansh", course : "Online Classroom Course", exam : "JEE main. \'25", result : "AIR 41", category : "JEE", img : "dummy_human.webp"},
    {name : "Pratik", course : "Online Classroom Course", exam : "CBSE 7th \'25", result : "98.75%", category : "CLASSES 6-10", img : "dummy_human.webp"},
    {name : "Shresht", course : "Online Classroom Course", exam : "NEET UG \'25", result : "AIR 764", category : "NEET", img : "dummy_human.webp"}
]

const courses = [
  // ---------- JEE ----------
  {
    id: 1,
    category: 'JEE',
    badges: ['LIVE COURSE'],
    title: 'JEE Leader Online Course: Target 2027',
    class: '12 PLUS',
    duration: '1 year',
    language: 'Hinglish, English',
    startDate: '06 July, 2026',
    student: {
      img: 'dummy_human.webp',
      name: 'Kuntal Choudhury',
      tag: 'AIR 776',
      note: 'Chose this course | JEE Adv. 2026',
    },
  },
  {
    id: 2,
    category: 'JEE',
    badges: ['RECORDED LECTURES + ONLINE TEST SERIES'],
    title: 'JEE Enthusiast Self-Study PRO Course: Target 2027',
    class: '12',
    duration: '1 year',
    language: 'English',
    startDate: '05 July, 2026',
    student: {
      img: 'dummy_human.webp',
      name: 'Natu Dhruv Amol',
      tag: 'AIR 293',
      note: 'Attempted 30 Online tests | JEE Adv. 2025',
    },
  },

  // ---------- NEET ----------
  {
    id: 3,
    category: 'NEET',
    badges: ['LIVE COURSE', 'BESTSELLER'],
    title: 'NEET Achiever Online Course: Target 2027',
    class: '12 PLUS',
    duration: '1 year',
    language: 'Hinglish',
    startDate: '07 July, 2026',
    student: {
      img: 'dummy_human.webp',
      name: 'Debarghya Bag',
      tag: 'AIR 247',
      note: 'Chose this course | NEET-UG 2025 | AIIMS, Delhi',
    },
  },
  {
    id: 4,
    category: 'NEET',
    badges: ['STUDY MATERIAL + TEST SERIES + RECORDED'],
    title: 'Leader Self-Study PRO (DLP Joint Package): Target 2027',
    class: '12 Plus',
    duration: '1 year',
    language: 'Hinglish',
    startDate: '19 July, 2026',
    student: {
      img: 'dummy_human.webp',
      name: 'Aanvi Thakur',
      tag: 'AIR 796',
      note: 'Studied with this course | NEET-UG 2025',
    },
  },

  // ---------- Classes 6-10 ----------
  {
    id: 5,
    category: 'CLASSES 6-10',
    badges: ['LIVE COURSE'],
    title: 'Foundation JEE Ultimate + NCERT Course',
    class: '10',
    duration: '1 year',
    language: 'Hinglish, English',
    startDate: '22 June, 2026',
    student: {
      img: 'dummy_human.webp',
      name: '489+ students scored 90%+',
      tag: null,
      note: 'in CBSE Boards 2025',
    },
  },
  {
    id: 6,
    category: 'CLASSES 6-10',
    badges: ['LIVE COURSE'],
    title: 'Foundation JEE & Olympiads Online Course',
    class: '9',
    duration: '1 year',
    language: 'Hinglish, English',
    startDate: '28 June, 2026',
    student: {
      img: 'dummy_human.webp',
      name: 'Charuvrat Bains',
      tag: null,
      note: 'Won 2 Silver & 1 Bronze for India at IESO',
    },
  },
];

const testimonials = [
  {
    id: 1,
    headline: 'Boring subjects became interesting!',
    img: 'dummy_human.webp',
    name: "Alankriti Asthana's Mother",
    location: 'Bengaluru, Karnataka',
    badge: '94%',
    exam: 'CBSE 10th',
    caption: "My son's performance in tests kept improving regularly & I never had a second thought.",
  },
  {
    id: 2,
    headline: 'The study schedule was perfect',
    img: 'dummy_human.webp',
    name: "Yogita Goyal's Father",
    location: 'Kaithal, Haryana',
    badge: 'AIR 1697',
    exam: 'JEE Adv. 2024',
    caption: "Without this guidance, IIT Roorkee would've remained a dream for my daughter.",
  },
  {
    id: 3,
    headline: 'The quality of tests was top-notch!',
    img: 'dummy_human.webp',
    name: "Simran Goyal's Father",
    location: 'Jaipur, Rajasthan',
    badge: '527/720',
    exam: 'NEET 2025',
    caption: "My son's performance in tests kept improving regularly & I never had a second thought.",
  },
  {
    id: 4,
    headline: 'Her mental ability improved a lot',
    img: 'dummy_human.webp',
    name: "Inchara Shasti's Mother",
    location: 'Bengaluru, Karnataka',
    badge: 'Class 6',
    exam: '2025',
    caption: "My son's performance in tests kept improving regularly & I never had a second thought.",
  },
  {
    id: 5,
    headline: 'My child was WITH me all the time',
    img: 'dummy_human.webp',
    name: "Suchi Jain's Father",
    location: 'Udham Singh Nagar, Uttarakhand',
    badge: '695/720',
    exam: 'NEET 2024',
    caption: "My son's performance in tests kept improving regularly & I never had a second thought.",
  },
  {
    id: 6,
    headline: 'The right competitive environment',
    img: 'dummy_human.webp',
    name: "Aditya Undale's Father",
    location: 'Bengaluru, Karnataka',
    badge: '95.4%',
    exam: 'CBSE 10th',
    caption: "My son's performance in tests kept improving regularly & I never had a second thought.",
  },
  {
    id: 7,
    headline: 'No tiring commute, no traffic!',
    img: 'dummy_human.webp',
    name: "Param Tiwari's Mother",
    location: 'Anand, Gujarat',
    badge: '665/720',
    exam: 'NEET 2024',
    caption: 'My son could focus better & we could observe his progress day by day.',
  },
  {
    id: 8,
    headline: 'He got all the guidance online!',
    img: 'dummy_human.webp',
    name: "Azim Ahmed's Mother",
    location: 'Howrah, West Bengal',
    badge: 'AIR 815',
    exam: 'JEE Adv. 2025',
    caption: "My son's performance in tests kept improving regularly & I never had a second thought.",
  },
  {
    id: 9,
    headline: "My son's doubts were resolved 24/7",
    img: 'dummy_human.webp',
    name: "Param Tiwar's Father",
    location: 'Anand, Gujarat',
    badge: '665/720',
    exam: 'NEET 2024',
    caption: "My son's performance in tests kept improving regularly & I never had a second thought.",
  },
  {
    id: 10,
    headline: 'Complex concepts simplified',
    img: 'dummy_human.webp',
    name: "Aashna Parikh's Mother",
    location: 'Thane, Maharashtra',
    badge: 'Class 9',
    exam: '2025',
    caption: "My son's performance in tests kept improving regularly & I never had a second thought.",
  },
  {
    id: 11,
    headline: 'My son was safe at home',
    img: 'dummy_human.webp',
    name: "Chirag Singh's Father",
    location: 'Lucknow, Uttar Pradesh',
    badge: 'AIR 516',
    exam: 'JEE Adv. 2025',
    caption: "My son's performance in tests kept improving regularly & I never had a second thought.",
  },
];

const footerData = [
  {
    id: 1,
    title: 'About',
    links: [
      { label: 'About us', href: '#' },
      { label: 'Blog', href: '#' },
      { label: 'Allen News', href: '#' },
      { label: 'Privacy policy', href: '#' },
      { label: 'Public notice', href: '#' },
      { label: 'Careers', href: '#' },
      { label: 'Dhoni Inspires NEET Aspirants', href: '#' },
      { label: 'Dhoni Inspires JEE Aspirants', href: '#' },
    ],
  },
  {
    id: 2,
    title: 'Help & Support',
    links: [
      { label: 'Refund policy', href: '#' },
      { label: 'Transfer policy', href: '#' },
      { label: 'Terms & Conditions', href: '#' },
      { label: 'Contact us', href: '#' },
    ],
  },
  {
    id: 3,
    title: 'Popular goals',
    links: [
      { label: 'NEET Coaching', href: '#' },
      { label: 'JEE Coaching', href: '#' },
      { label: '6th to 10th', href: '#' },
    ],
  },
  {
    id: 4,
    title: 'Courses',
    links: [
      { label: 'Classroom Courses', href: '#' },
      { label: 'Online Courses', href: '#' },
      { label: 'Distance Learning', href: '#' },
      { label: 'Online Test Series', href: '#' },
      { label: 'International Olympiads Online Course', href: '#' },
      { label: 'NEET Test Series', href: '#' },
      { label: 'JEE Test Series', href: '#' },
      { label: 'JEE Main Test Series', href: '#' },
    ],
  },
  {
    id: 5,
    title: 'Centers',
    links: [
      { label: 'Kota', href: '#' },
      { label: 'Bangalore', href: '#' },
      { label: 'Indore', href: '#' },
      { label: 'Delhi', href: '#' },
      { label: 'More centres', href: '#' },
    ],
  },
  {
    id: 6,
    title: 'Exam information',
    links: [
      { label: 'JEE Main', href: '#' },
      { label: 'JEE Advanced', href: '#' },
      { label: 'NEET UG', href: '#' },
      { label: 'CBSE', href: '#' },
      { label: 'NIOS', href: '#' },
      { label: 'NCERT Solutions', href: '#' },
      { label: 'Olympiad', href: '#' },
      { label: 'NEET Mock Test', href: '#' },
      { label: 'NEET Past Years Papers', href: '#' },
      { label: 'NEET Sample Papers', href: '#' },
      { label: 'NEET Answer Key 2026', href: '#' },
      { label: 'NEET College Predictor 2026', href: '#' },
      { label: 'NEET Rank Predictor 2026', href: '#' },
      { label: 'NEET Cutoff', href: '#' },
      { label: 'NEET Exam Analysis', href: '#' },
      { label: 'NEET Revision Notes', href: '#' },
    ],
  },
];

const row1 = ['Mock Tests', 'Flashcards', 'Career Guidance', 'Live Classes', '24×7 Doubt Solving'];
const row2 = ['Revision Notes', 'PYQ Tests', 'Mentorship', 'Improvement Book', 'PYQ Practice', 'Meditation Session'];
const row3 = ['ALLEN Important Q\'s', 'Topic-wise Tests', 'Regular Homework', 'Topic-wise Videos', 'Subjective Tests'];


const coursestTab = ['JEE', 'NEET', 'CLASSES 6-10']
const tabs = ['ALL', 'NEET', 'JEE', 'CLASSES 6-10']
const CourseMode = ['Online', 'Offline']

const Pages = () => {
    return(
        <div>
            <Pageone/>
            <PageTwo/>
            <PageThree/>
            <PageFour/>
            <PageFive/>
            <PageSix/>
        </div>
        
    )
}



const Pageone = () => {
    return(
        <div className='h-[800px] flex flex-col  bg-blue-100'>
            <div className='h-[500px] w-[1100px] mt-20 mx-auto'>
                <Swiper
                modules={[Autoplay, Pagination]}
                autoplay={{ delay: 4000 }}
                pagination={{ clickable: true }}
                loop
                grabCursor={true}
                className='h-full w-full'
                >
                    {slides.map((src, i)=> (
                        <SwiperSlide key={i}>
                            <img src={src} className="w-full rounded-4xl"/>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>


            <div className='Explore_courses flex flex-col ml-[400px]'>
                <h2 className='text-3xl font-bold  text-grey-700'>Explore Courses</h2>

                <div className='Ec_item_div flex flex-row gap-10 mt-10'>
                    <div className='cursor-pointer flex flex-col justify-center items-center Ec-item border-1 w-[250px] h-[110px] shadow-xl  text-center rounded-3xl bg-white font-bold text-lg border-none'>
                        <FaVideo className = "text-pink-400 mb-3" size = {50}/>
                        <p>Live Course</p>
                    </div>
                    <div className='cursor-pointer flex flex-col justify-center items-center Ec-item border-1 w-[250px] h-[110px] shadow-xl  text-center rounded-3xl bg-white font-bold text-lg border-none'>
                        <BsEasel2Fill className = "text-green-600 mb-3" size = {50}/>
                        <p>Classroom</p>
                    </div>
                    <div className='cursor-pointer flex flex-col justify-center items-center Ec-item border-1 w-[250px] h-[110px] shadow-xl  text-center rounded-3xl bg-white font-bold text-lg border-none'>
                        <BsBookFill className = "text-blue-400 mb-3" size = {50}/>
                        <p>Self Study</p>
                    </div>
                    <div className='cursor-pointer flex flex-col justify-center items-center Ec-item border-1 w-[250px] h-[110px] shadow-xl  text-center rounded-3xl bg-white font-bold text-lg border-none'>
                        <BsClipboardCheckFill className = "text-purple-400 mb-3" size = {50}/>
                        <p>Test series</p>
                    </div>
                </div>
            </div>
            
        </div>
    )
}

const PageTwo = () =>{
    const [activeTab, setActivetab] = useState('ALL')

    const [activeCourseTab, setCourseTab] = useState('JEE')

    const filteredStudents = 
            activeTab === 'ALL'
                ? students
                : students.filter((s)=> s.category === activeTab)

    const filteredCourse = courses.filter((c) => c.category === activeCourseTab)
    
    return(
        <div className='ml-50 mt-20'>
            <div className=''>
                <h1 className='font-bold text-3xl '>Meet Our Stars ✨</h1>

                <div className='flex gap-10 mt-10'>
                    {tabs.map((tab)=> (
                        <button 
                            onClick={()=>setActivetab(tab)}
                            className={`border-1 rounded-lg px-3 py-3 h-[50px] cursor-pointer  ${
                                activeTab === tab
                                ? 'border-blue-500 bg-blue-50'
                                : 'border-grey-500 text-gray-700 hover:border-gray-400'
                            }`}
                            
                        >{tab}</button>
                    ))}
                </div>

                <div className='flex gap-5 p-4 overflow-x-auto mt-10'>
                    {filteredStudents.map((s, i)=> (
                        <div className='item_div w-[224px] rounded-2xl border-none overflow-hidden flex-shrink-0 shadow-xl transition-shadow hover:shadow-3xl hover:-translate-y-1 transition-all duration-300 animate-fadeIn' key={i}>
                            <div className='img_div bg-blue-500'>
                                <img src={s.img} className='rounged-lg'/>
                                <div className='h-[30px] bg-black text-white text-lg text-center'>{s.exam}</div>
                            </div>

                            <div className='item-text-div p-5'>
                                <h2 className='text-2xl font-bold'>{s.name}</h2>
                                <p>{s.course}</p>
                                <p className='text-lg font-semibold'>{s.exam}</p>
                                <div className='flex items-center justify-between'>
                                    <p className='text-blue-600 font-bold text-3xl'>{s.result}</p>
                                    <div>
                                        <ArrowRight size={34} className="text-blue-500"/>
                                    </div>
                                </div>
                                

                            </div>

                        </div>
                    ))}
                </div>
            </div>




            <div className='mt-40'>
                <div>
                    <h2 className='text-4xl font-bold'>Courses chosen by <span className='text-blue-500'>our champions</span></h2>

                    <div className='flex gap-10 mt-10'>
                        {coursestTab.map((tab)=>(
                            <button 
                            onClick={()=> setCourseTab(tab)}
                            className={`border-1 rounded-lg px-3 py-3 curser-pointer ${
                                activeCourseTab === tab
                                ? 'border-blue-500 bg-blue-50'
                                : 'border-grey-500 telx-grey-700 hover:border-gray-400'
                            }`}>
                                {tab}
                            </button>
                        ))}
                    </div>
                    
                    <div className='courses_div_main_container flex gap-10 mt-5 '>
                        {filteredCourse.map((course)=>(
                            <div className='border-1 rounded-3xl overflow-hidden border-grey-300 shadow-xl'>
                                <div className='main-contaier_part-1 bg-blue-50 p-5 '>
                                    <h2 className='font-bold text-xl'>{course.title}</h2>

                                    <div className='flex justify-between p-3'>
                                        <p><span className='text-grey-400 text-lg'>Class: </span><span className='font-bold'>{course.class}</span></p>
                                        <p><span className='text-grey-400 text-lg'>Duration: </span><span className='font-bold'>{course.duration}</span></p>
                                    </div>
                                </div>

                                <div className='main-container_part-2 bg-grey-600 p-5'>
                                    <div className='language_n_date flex flex-row justify-between'>
                                        <div className='flex flex-col'>
                                            <p className='text-grey-500'>Language: </p>
                                            <p className='font-bold'>{course.language}</p>
                                        </div>
                                        <div className='flex flex-col'>
                                            <p className='text-grey-500'>Start From: </p>
                                            <p className='font-bold'>{course.startDate}</p>
                                        </div>
                                    </div>
                                    <button className='border-1 rounded-lg bg-blue-500 text-white w-full p-1 mt-3 text-lg cursor-pointer hover:bg-blue-600'>Enroll Now</button>
                                </div>

                                <hr/>

                                <div className='main-container_part-3 mt-3 p-3'>
                                    <div className='flex'>
                                        <img src={course.student.img} className='w-20 h-15'/>
                                        <div className='flex flex-col'>
                                            <div className='flex items-center'>
                                                <p className='font-bold text-lg'>{course.student.name}</p>
                                                <p className='bg-green-600 rounded-3xl text-white font-semibold p-1 ml-3'>{course.student.tag}</p>
                                            </div>
                                            <p className='text-grey-30 text-sm'>{course.student.note}</p>
                                        </div>
                                    </div>
                                </div>

                            </div>   
                        ))}
                    </div>


                    <button className='text-center hover:bg-grey-800 cursor-pointer w-[1000px] rounded-3xl font-bold mt-10 border-2 p-2 border-blue-500'>View all courses</button>
                </div>
            </div>

        </div>
    )
}

const PageThree = () => {
    return(
        <div className='ml-50 mt-50'>
            <h2 className='text-3xl font-bold'>ALLEN Online se, <span className='text-blue-600'>success MUMKIN hai!</span></h2>
            <p className='text-lg'>What our Parants say about us</p>


            <div className='flex gap-10 overflow-x-auto mt-10 no-scrollbar]'>
                {testimonials.map((t)=>(
                    <div className='flex-shrink-0 border-none rounded-3xl overflow-hidden shadow-3xl'>
                        <div className='upper_div bg-blue-100 p-3 rounded-xl h-[100px]'>
                            <p className='font-semibold text-center text-lg'>{t.headline}</p>
                        </div>
                        <div className='lower_div rounded-3xl bg-white flex flex-col -translate-y-10'>
                                <div className='img_div rounded-xl relative group'>
                                    <img src={t.img} className='w-[200px] h-[250px] mt-5 mx-auto'/>


                                    <div className='absolute bg-black/70 p-4 -translate-y-17 opacity-0 group-hover:opacity-100 duration-1000'>
                                        <p className="text-white text-sm text-center">
                                            {t.caption}
                                        </p>
                                    </div>
                                </div>


                                <div className='testimonial_text flex justify-between p-3'>
                                    <div className='flex flex-col mr-7'>
                                        <p className='text-2xl font-semibold'>{t.name}</p>
                                        <p className='text-sm text-grey-300 text-lg'>{t.location}</p>
                                    </div>
                                    <div className='flex flex-col'>
                                        <p className='bg-blue-600 rounded-2xl p-3 text-center'><span className='border-3 text-white font-semibold rounded-2xl p-2 text-sm'>{t.badge}</span></p>
                                        <p className='mt-2 font-semibold'>{t.exam}</p>
                                    </div>
                                </div>
                        </div>
                        
                    </div>
                    
                ))}
            </div>


            <div className='mt-30'>
                <h2 className='text-3xl font-bold'>Explore <span className='text-blue-600'>Online Courses</span></h2>

                <div className='stream_section flex mt-10 gap-10'>
                    <div className='border-1 p-3 text-center rounded-3xl flex flex-col justify-center items-center cursor-pointer'>
                        <IoMagnetSharp size={70} className='text-purple-500'/>
                        <div className='flex justify-between mt-10'>
                            <p className='text-2xl mr-20 font-semibold'>JEE</p>
                            <div className='border-2 border-blue-600 rounded-full flex justify-center items-center'>
                                <ArrowRight size={30} className='text-blue-600 cursor-pointer'/>
                            </div>
                            
                        </div>
                        
                    </div>

                    <div className='border-1 p-3 text-center rounded-3xl flex flex-col justify-center items-center cursor-pointer'>
                        <FaUserDoctor size={70} className='text-green-500'/>
                        <div className='flex justify-between mt-10'>
                            <p className='text-2xl mr-20 font-semibold'>NEET</p>
                            <div className='border-2 border-blue-600 rounded-full flex justify-center items-center'>
                                <ArrowRight size={30} className='text-blue-600 cursor-pointer'/>
                            </div>
                            
                        </div>
                        
                    </div>

                    <div className='border-1 p-3 text-center rounded-3xl flex flex-col justify-center items-center cursor-pointer'>
                        <MdOutlineGrass size={70} className='text-green-700'/>
                        <div className='flex justify-between mt-10'>
                            <p className='text-2xl mr-20 font-semibold'>CLASSES 6-10</p>
                            <div className='border-2 border-blue-600 rounded-full flex justify-center items-center'>
                                <ArrowRight size={30} className='text-blue-600 cursor-pointer'/>
                            </div>
                            
                        </div>
                        
                    </div>
                </div>
            </div>

        </div>
    )
}

const PageFour = () => {


    const Pill = ({label}) => {
        return(
            <div className='flex items-center gap-2 bg-white rounded-full px-5 py-3 shadow-sm whitespace-nowrap flex-shrink-0'>
                <span className='w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center'>🔵</span>
                <span className='font-semibold text-sm'>{label}</span>
            </div>
        )
    }


    const MarqueeRow = ({items, direction = 'left'}) => {
        return(
            <div className='overflow-hidden w-full'>
                <div className={`flex gap-10 w-max ${direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right'}`}>
                    {[...items, ...items, ...items, ...items].map((label, i)=>(
                        <Pill key = {i} label = {label}/>
                    ))}
                </div>
            </div>
        )
    }

    return(
        <div className='bg-blue-50 p-1 mt-7'>

            <div className='flex justify-between items-center ml-50 mt-10 mb-10'>
                <h2 className='text-3xl font-bold'>Learn more about <span className='text-blue-500'>ALLEN App</span></h2>

                <div className='flex justify-center items-center'>
                    <div className='flex justify-center items-center'>
                        <p><BiLogoPlayStore size={50}/></p>
                        <p className='text-xl ml-1 mr-6'>4.6</p>
                    </div>
                    <div className='flex justify-center items-center'>
                        <p><FaApple size={50}/></p>
                        <p className='text-xl ml-1'>4.2</p>
                    </div>
                    
                    
                    <button className='mr-50 ml-10 download_btn bg-blue-500 text-white font-bold text-2xl rounded-4xl p-3 cursor-pointer'>Download Now</button>
                </div>
            </div>

            <div className='flex flex-col gap-7  py-8'>
                <MarqueeRow items = {row1} direction="right"/>
                <MarqueeRow items = {row2} direction="left"/>
                <MarqueeRow items = {row3} direction="right"/>
            </div>

        </div>
        
    )
}

const PageFive = () => {
    
    const [activeCourseMode, setCourseMode] = useState('Offline')
    

    return(
        <div className='ml-50 p-10'>
            <div className='flex mt-30'>
                <div className='flex flex-col'>
                    <h2 className='font-bold text-4xl mb-3'>Request a callback</h2>
                    <p className='text-2xl text-grey-100'>Or call +91 95000000</p>

                    <div className='flex justify-center items-center mt-5'>
                        <p className='text-xl mr-3'>1/2</p>
                        <hr className='p-2 bg-green-600 w-[200px] border-none rounded-4xl translate-x-1'/>
                        <hr className='p-2 bg-green-100 w-[150px] border-none rounded-4xl'/>
                    </div>
                </div>

                <div className='form ml-150'>
                    <form>
                        <div className='flex flex-col mb-10'>
                            <label htmlFor='name' className='text-xl ml-2 mb-1'>Name</label>
                            <input className='border-1 p-4 rounded-3xl w-[400px]' placeholder='Ex: Rohit Sharma' id='name'/>
                        </div>

                        <div className='flex flex-col'>
                            <label htmlFor='mobile_number' className='text-xl ml-2 mb-1'>Mobile Number</label>
                            <input className='border-1 p-4 rounded-3xl' placeholder='Ex: 95000000' id='mobile_number'/>
                        </div>


                        <div className='mt-10'>
                            <label htmlFor='courseMode' className='text-xl'>Course Mode</label>
                            <div className='flex gap-10 mt-3' id='courseMode'>
                                {CourseMode.map((course)=>(
                                    <button 
                                        type='button'
                                        onClick={()=> setCourseMode(course)}
                                        className={`border-1 p-4 rounded-xl cursor-pointer ${
                                        activeCourseMode === course
                                        ? 'border-blue-500 bg-blue-50'
                                        : 'bg-grey-50'
                                    }`}
                                    
                                    >{course}</button>
                                ))}
                            </div>

                            <button type='button' className='rounded-4xl p-3 font-semibold border-1 mt-6 w-[200px] bg-blue-500 text-white cursor-pointer hover:bg-blue-700'>Let's get started</button>

                        </div>
                        
                        
                    </form>
                </div>

                

            </div>
            
        </div>
    )
}

const PageSix = () => {
    return(
        <footer className='bg-blue-50  px-50 py-26'>
            <div className='grid grid-cols-6 gap-10 mx-auto'>
                {footerData.map((col)=>(
                    <div key={col.id}>
                        <h3 className='font-bold mb-5'>{col.title}</h3>
                        <ul className="flex flex-col gap-3">
                            {col.links.map((link, i)=>(
                                <li key={i}>
                                    <a href={link.href} className='text-gray-700 hover:text-blue-600 text-sm'>
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            <hr className='w-full h-[10px] mt-10'/>

            <div>
                <div className='logo mt-10'>
                    <div className='social flex gap-10'>
                        <FaYoutube size={30}/>
                        <FaInstagram size={30}/>
                        <FaFacebook size={30}/>
                        <FaSquareXTwitter size={30}/>
                        <FaLinkedin size={30}/>
                    </div>
                    <div className='mt-3'>
                        ALLEN Career Institute Pvt. Ltd. © All Rights Reserved.
                    </div>

                </div>

                <div className='sign_logo'>

                </div>
            </div>
        </footer>
    )
}

export default Pages