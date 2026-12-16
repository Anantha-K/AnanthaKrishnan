// import React, { useEffect, useState } from "react";
// import { HiOutlineMenuAlt3 } from "react-icons/hi";

// export default function Navbar() {
  import {BiMenuAltLeft} from 'react-icons/bi'


//   return (
//     <div className="flex fixed top-0  justify-end px-2 py-5 min-w-full bg-right  z-0 motion-safe:animate-fadeIn">
//       <ul className="flex text-white min-w-full justify-center space-x-10 text-lg">
//         <li className="cursor-pointer hover:text-red-600 transition duration-700">
//         <a href="#Home">Home</a>
//         </li>
//         <li className="cursor-pointer hover:text-red-600 transition duration-700">
//           <a href="#About">About</a>
//         </li>
//         <li className="cursor-pointer hover:text-red-600 transition duration-700">
//         <a href="#Skills">Skills</a>
//         </li>
//         <li className="cursor-pointer hover:text-red-600 transition duration-700">
//           Blog
//         </li>
      
//       </ul>

//     <div>

   
//     </div>
   
//     </div>
//   );
// }import React, { useState, useEffect } from 'react';

// const Header = () => {
//   const [headerClass, setHeaderClass] = useState('text-white');

//   useEffect(() => {
//     const handleScroll = () => {
//       if (window.scrollY > 608) {
//         setHeaderClass('bg-white text-black');
//       } else {
//         setHeaderClass('bg-blue-100 text-white');
//       }
//     };

//     window.addEventListener('scroll', handleScroll);

//     return () => {
//       window.removeEventListener('scroll', handleScroll);
//     };
//   }, [headerClass]);

//   return (
//     <header className={`fixed top-0 z-10 w-full  shadow ${headerClass}`}>
//       <div className="flex items-center justify-between px-6 py-3 sm:flex-row sm:justify-start sm:px-10">
//         <div className="flex items-center">
//           <a href="#Home" className="text-black font-medium text-lg hover:text-red-600 transition duration-700">Home</a>
//           <a href="#About" className="ml-10 text-black font-medium text-lg hover:text-red-600 transition duration-700">About</a>
//           <a href="#Skills" className="ml-10 text-black font-medium text-lg hover:text-red-600 transition duration-700">Skills</a>
//           <a href="#Blog" className="ml-10 text-black font-medium text-lg hover:text-red-600 transition duration-700">Blog</a>
//         </div>
//       </div>
//     </header>
//   );
// };

// export default Header;



// import React, { useState, useEffect } from 'react';

// const Header = () => {
//   const [headerClass, setHeaderClass] = useState('bg-transparent text-white');
//   const [activeLink, setActiveLink] = useState('');


//   useEffect(() => {
//     const handleScroll = () => {
//       if (window.scrollY > 608) {
//         setHeaderClass('bg-black text-white py-4');
//       } else {
//         setHeaderClass('bg-transparent text-white');
//       }
//     };

//     window.addEventListener('scroll', handleScroll);

//     return () => {
//       window.removeEventListener('scroll', handleScroll);
//     };
//   }, [headerClass]);
//   const handleClick = (link) => {
//     setActiveLink(link);
//   };

//   return (
//     <header className={`fixed top-0 z-10 w-full shadow ${headerClass} flex justify-center transition ease-in-out duration-100`}>
//       <div className="flex items-center justify-between px-6 py-3 sm:flex-row sm:justify-start sm:px-10">
//         <div className="flex items-center">
//         <a href="#Home" className={`text-white font-medium text-lg hover:text-red-600 transition duration-700 ${activeLink === 'Home' ? 'text-red-600' : ''}`} onClick={() => handleClick('Home')}>Home</a>
//           <a href="#About" className={`ml-10 text-white font-medium text-lg hover:text-red-600 transition duration-700 ${activeLink === 'About' ? 'text-red-600' : ''}`} onClick={() => handleClick('About')}>About</a>
//           <a href="#Skills" className={`ml-10 text-white font-medium text-lg hover:text-red-600 transition duration-700 ${activeLink === 'Skills' ? 'text-red-600' : ''}`} onClick={() => handleClick('Skills')}>Skills</a>
//           <a href="#Blog" className={`ml-10 text-white font-medium text-lg hover:text-red-600 transition duration-700 ${activeLink === 'Blog' ? 'text-red-600' : ''}`} onClick={() => handleClick('Blog')}>Blog</a>
//         </div>
//       </div>
//     </header>
//   );
// };

// export default Header;



import React, { useState, useEffect } from 'react';

const Header = () => {
  const [headerClass, setHeaderClass] = useState('bg-transparent text-white');
  const [activeLink, setActiveLink] = useState('Home');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setHeaderClass('bg-black text-white py-2');
      } else {
        setHeaderClass('bg-transparent text-white');
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [headerClass]);

  const handleClick = (link) => {
    setActiveLink(link);
    setMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 z-10 w-full shadow ${headerClass} flex lg:justify-center transition ease-in-out duration-200 sm:justify-start`}>
      <div className="flex items-center justify-between px-6 py-3 sm:flex-row sm:justify-start sm:px-10">
        <div className="flex items-center">
          <button
            className="text-white font-medium text-3xl hover:text-red-600 transition duration-700 sm:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <BiMenuAltLeft/>
          </button>
          <nav
            className={`sm:flex sm:items-center sm:ml-auto ${
              menuOpen ? 'block' : 'hidden'
            }`}
          >
            <a href="#Home" className={`text-white font-medium lg:text-xl hover:text-red-600 sm:text-sm transition duration-700 ${activeLink === 'Home' ? 'text-red-600' : ''}`} onClick={() => handleClick('Home')}>Home</a>
            <a href="#About" className={`ml-10 text-white font-medium lg:text-xl hover:text-red-600  sm:text-sm transition duration-700 ${activeLink === 'About' ? 'text-red-600' : ''}`} onClick={() => handleClick('About')}>About</a>
            <a href="#Skills" className={`ml-10 text-white font-medium lg:text-xl hover:text-red-600 sm:text-sm  transition duration-700 ${activeLink === 'Skills' ? 'text-red-600' : ''}`} onClick={() => handleClick('Skills')}>Skills</a>
            <a href="#Blog" className={`ml-10 text-white font-medium lg:text-xl hover:text-red-600  sm:text-sm transition duration-700 ${activeLink === 'Blog' ? 'text-red-600' : ''}`} onClick={() => handleClick('Blog')}>Blog</a>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;