import { useEffect, useState } from "react"
import './Home.css'
import Prop1 from "../Prop1/Prop1";

const Home = () => {
  return (
    <div>
      {/* hero section start ----------------------------------------------------------------------------------------*/}
      <div>
        <img className="heroimg" src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170" alt="image not loaded" />
      </div>
      {/* hero section End ------------------------------------------------------------------------------------------*/}

      <Prop1 heading='ACC : Courses'/>
      {/* card section start ----------------------------------------------------------------------------------------*/}
      <div className="flex cardsec">

        {/* Card 1 start */}
        <div className="max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
          <a href="#">
            <img className=" cimg rounded-t-lg" src="https://freepngimg.com/thumb/java/5-2-java-png-clipart-thumb.png" alt="Java" />
          </a>
          <div className="p-5">
            <a href="#">
              <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Learn Java </h5>
            </a>
            <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">Java is popular progrsmming language. Java is used to develop mobile apps, web apps, dekstop apps, games and much more.</p>
            <a href="#" className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
              Contact Us
              <svg className="rtl:rotate-180 w-3.5 h-3.5 ms-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 10">
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M1 5h12m0 0L9 1m4 4L9 9" />
              </svg>
            </a>
          </div>
        </div>
        {/* Card 1 End */}

        {/* Card 2 start */}
        <div className=" cc max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
          <a href="#">
            <img className=" cimg rounded-t-lg" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7ZCAlF364FkFz7B_34eWPainlBYhM2KCnRw&s" alt="React" />
          </a>
          <div className="p-5">
            <a href="#">
              <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Learn React</h5>
            </a>
            <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">React is a JavaScript library for building user interfaces. React is used to built single-page application </p>
            <a href="#" className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
              Contact Us
              <svg className="rtl:rotate-180 w-3.5 h-3.5 ms-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 10">
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M1 5h12m0 0L9 1m4 4L9 9" />
              </svg>
            </a>
          </div>
        </div>
        {/* Card 2 End */}

        {/* Card 3 start */}
        <div className=" cc max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
          <a href="#">
            <img className=" cimg rounded-t-lg" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqSVa4SbcsnLpKtV9up8N6HmCqw0o7ilDyxg&s" alt="Mysql" />
          </a>
          <div className="p-5">
            <a href="#">
              <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Learn MySQL</h5>
            </a>
            <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">MySQL is a widly used relational database management system (RDBMS). MySQL is free and open-source. MySQL is ideal for both small and large application .</p>
            <a href="#" className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
              Contact Us
              <svg className="rtl:rotate-180 w-3.5 h-3.5 ms-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 10">
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M1 5h12m0 0L9 1m4 4L9 9" />
              </svg>
            </a>
          </div>
        </div>
        {/* Card 3 End */}


      </div>
      {/* card section end ------------------------------------------------------------------------------------------*/}

      {/* Information Section start */}

      <div className="info">
        <div>
          <center>
            <h1 className="text-2xl font-bold text-blue-800">Java Full Stack Devlopment </h1>
          </center>
        </div>
        <br /><br />
        <div>
          <p>Java full-stack development involves building and maintaining both the front-end (client-side) and back-end (server-side) components of web applications using Java as a core technology. A Java full-stack developer possesses expertise across various layers of an application, enabling them to create complete and functional web solutions.</p>
        </div>
      </div>

      {/* Information Section end */}

    </div>

  )

}
export default Home;