import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { assets } from '@/assets/assets';

const Navbar = ({ isDarkMode, setIsDarkMode }) => {

    const [isScroll, setIsScroll] = useState(false)
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const sideMenuRef = useRef();

    const openMenu = () => setIsMenuOpen(true);
    const closeMenu = () => setIsMenuOpen(false);

    useEffect(() => {
        const handleScroll = () => setIsScroll(window.scrollY > 50)
        handleScroll()
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    useEffect(() => {
        document.body.style.overflow = isMenuOpen ? 'hidden' : ''

        const handleEscape = (event) => {
            if (event.key === 'Escape') closeMenu()
        }

        window.addEventListener('keydown', handleEscape)
        return () => {
            document.body.style.overflow = ''
            window.removeEventListener('keydown', handleEscape)
        }
    }, [isMenuOpen])

  return (
    <> 
      <nav className={`w-full fixed px-5 lg:px-8 xl:px-[8%] py-3 flex items-center justify-between z-50 transition-all duration-300
        ${isScroll ? "border-b border-black/5 bg-[#f8f7f4]/90 backdrop-blur-xl dark:border-white/8 dark:bg-[#101014]/85" : ""}`}>

        <a href="#top" className="flex items-center gap-2 font-semibold tracking-tight">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#ff775f] text-sm text-[#101014]">CE</span>
          <span className="hidden sm:inline">Chigozie Emuchay</span>
        </a>

        <ul className="hidden md:flex items-center gap-1 rounded-full border border-black/8 bg-white/70 p-1 text-sm dark:border-white/10 dark:bg-white/5">

          <li><a className="block rounded-full px-4 py-2 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black" href="#about">About</a></li>
          <li><a className="block rounded-full px-4 py-2 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black" href="#services">Services</a></li>
          <li><a className="block rounded-full px-4 py-2 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black" href="#work">Work</a></li>
        </ul>

        <div className='flex items-center gap-4'>
          <button
            type="button"
            aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={isDarkMode}
            onClick={() => setIsDarkMode(prev => !prev)}
            className="flex h-9 w-9 items-center justify-center rounded-full transition hover:bg-black/5 dark:hover:bg-white/10"
          >
            <Image
              src={isDarkMode ? assets.sun_icon : assets.moon_icon}
              alt=""
              className='w-5'
            />
          </button>

          <a href="#contact" className="hidden lg:flex items-center gap-3 px-10 py-2.5 border border-gray-500 rounded-full ml-4 font-ovo dark:border-white/50">
            Contact
            <Image
            src={isDarkMode ? assets.arrow_icon_dark : assets.arrow_icon} alt="arrow-icon" className="w-3 inline" />
          </a>

          <button
            type="button"
            className='block md:hidden ml-1 flex h-9 w-9 items-center justify-center rounded-full'
            onClick={openMenu}
            aria-label="Open navigation menu"
            aria-expanded={isMenuOpen}
          >
           <Image src={isDarkMode ? assets.menu_white : assets.menu_black} alt="" className="w-6" />
          </button>
        </div>


        {/* ------------mobile menu ------------ */}

        {isMenuOpen && (
          <button
            type="button"
            aria-label="Close navigation menu"
            className="fixed inset-0 z-[49] bg-black/30 backdrop-blur-sm md:hidden"
            onClick={closeMenu}
          />
        )}

        <ul ref={sideMenuRef} className={`fixed right-0 top-0 z-[50] flex h-screen w-64 flex-col gap-4 bg-[#f8f7f4] px-10 py-20 transition-transform duration-500 md:hidden dark:bg-[#101014] dark:text-white ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`} aria-hidden={!isMenuOpen}>

          <div className='absolute right-6 top-6' onClick={closeMenu}>
            <Image src={isDarkMode ? assets.close_white : assets.close_black} alt='' className='w-5 cursor-pointer'/>
          </div>

           <li><a className="font-Ovo" onClick={closeMenu} href="#top">Home</a></li>
          <li><a className="font-Ovo" onClick={closeMenu} href="#about">About me</a></li>
          <li><a className="font-Ovo" onClick={closeMenu} href="#services">Services</a></li>
          <li><a className="font-Ovo" onClick={closeMenu} href="#work">My Work</a></li>
          <li><a className="font-Ovo" onClick={closeMenu} href="#contact">Contact me</a></li>
        </ul>
      </nav>
    </>
  );
};


export default Navbar;
