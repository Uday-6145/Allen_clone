import { BsFillTelephoneFill } from "react-icons/bs";


const Header = () => {
    return (
        <div>
            <div className="header mr-25 ml-25">
                <div className="logo_n_call_div flex flex-row justify-between items-center  p-5">
                    <div className="Allen_logo p-3 cursor-pointer">
                        <img src="Allen_logo.webp" className="h-12 w-50"/>
                    </div>

                    <div className="call_n_login_btn flex flex-row gap-5 items-center">
                        <div className="flex flex-row justify-center items-center phone_icon bg-blue-500 border w-[50px] h-[50px] mt-3 rounded-full hover:bg-blue-800 hover:text-grey-400 cursor-pointer border-none">
                            <BsFillTelephoneFill className="text-white" size={25}/>
                        </div>
                        <button className="login_btn border rounded-4xl border-3 border-blue-500 text-lg font-semibold h-12 w-22 mt-3 hover:bg-blue-800 hover:text-white trasition-all duration-2s cursor-pointer">Login</button>
                    </div>

                </div>

                <div>
                    <nav>
                        <ul className="flex flex-row w-full justify-center gap-30">
                            <li>Classroom Courses</li>
                            <li>Online Cousses</li>
                            <li>Test Series</li>
                            <li>Result</li>
                            <li>Study material</li>
                            <li>Scholarship</li>
                            <li>ALLEN E-store</li>
                            <li>More</li>
                        </ul>
                        
                    </nav>
                </div>
            
            
            </div>


            <div className="bg-green-600 w-full text-center p-2 mt-5">
                <p className="text-white text-lg"><span className="text-yellow-200 text-center">🎉 20% EARLY BIRD ✨ </span>On NEET Repeater Batch starts 7th july →</p>
            </div>
        </div>
        
    )
}

export default Header