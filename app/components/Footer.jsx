import React from 'react'

const Footer = ({ isDarkMode }) => {
  return (
    <footer className='px-5 pb-8 pt-10 sm:px-8 lg:px-[8%]'>
      <div className='mx-auto max-w-[1280px]'>
        <div className='flex flex-col gap-8 border-t border-black/8 pt-8 dark:border-white/8 sm:flex-row sm:items-end sm:justify-between'>
          <div>
            <p className='text-sm text-gray-500 dark:text-white/45'>Let&apos;s build something meaningful.</p>
            <a href='mailto:kelmuchy@gmail.com' className='mt-2 block text-xl font-medium'>kelmuchy@gmail.com</a>
          </div>
          <ul className='flex items-center gap-6 text-sm text-gray-600 dark:text-white/60'>
            <li><a className='hover:text-[#ff775f]' href='https://github.com/Munchisis' target='_blank'>GitHub ↗</a></li>
            <li><a className='hover:text-[#ff775f]' href='https://www.behance.net/kelechiemuchay' target='_blank'>Behance ↗</a></li>
            <li><a className='hover:text-[#ff775f]' href='https://www.tiktok.com/@kelechiemuchay' target='_blank'>TikTok ↗</a></li>
          </ul>
        </div>
        <p className='mt-10 text-xs text-gray-400'>&copy; {new Date().getFullYear()} Chigozie Emuchay</p>
      </div>
    </footer>
    
  )
}

export default Footer
