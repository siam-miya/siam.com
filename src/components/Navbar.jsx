import React, { useState } from 'react'
import { Link } from 'react-router'
import { HiMenu, HiX } from "react-icons/hi";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className='bg-green-400 py-8 w-full'>
      <div className="container mx-auto px-4">
        <div className='flex items-center justify-between'>
          <Link to="/" className='font-bold text-2xl'>
            MD Siam Miya
          </Link>

          {/* Desktop Menu */}
          <ul className='hidden md:flex items-center gap-10'>
            <li>
              <Link
                className='inline-block text-lg hover:text-yellow-50 hover:scale-110 transition-transform duration-300'
                to="/service"
              >
                Service
              </Link>
            </li>
            <li>
              <Link
                className='inline-block text-lg hover:text-yellow-50 hover:scale-110 transition-transform duration-300'
                to="/skills"
              >
                Skills
              </Link>
            </li>
            <li>
              <Link
                className='inline-block text-lg hover:text-yellow-50 hover:scale-110 transition-transform duration-300'
                to="/projects"
              >
                Projects
              </Link>
            </li>
          </ul>

          {/* Desktop Button */}
          <div className="hidden md:block">
            <Link
              to="/contact"
              className='bg-indigo-500 py-3 px-6 rounded-2xl hover:text-yellow-50 transition-all duration-300'
            >
              Contact Me
            </Link>
          </div>

          {/* Mobile Menu Icon */}
          <div className="md:hidden text-3xl cursor-pointer" onClick={() => setOpen(!open)}>
            {open ? <HiX /> : <HiMenu />}
          </div>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="md:hidden mt-4 bg-green-300 rounded-xl p-6">
            <ul className='flex flex-col gap-6 text-center'>
              <li>
                <Link onClick={() => setOpen(false)} className='text-lg hover:text-yellow-50' to="/service">
                  Service
                </Link>
              </li>
              <li>
                <Link onClick={() => setOpen(false)} className='text-lg hover:text-yellow-50' to="/skills">
                  Skills
                </Link>
              </li>
              <li>
                <Link onClick={() => setOpen(false)} className='text-lg hover:text-yellow-50' to="/projects">
                  Projects
                </Link>
              </li>
              <li>
                <Link
                  onClick={() => setOpen(false)}
                  to="/contact"
                  className='bg-indigo-500 py-3 px-6 rounded-2xl hover:text-yellow-50 transition-all duration-300'
                >
                  Contact Me
                </Link>
              </li>
            </ul>
          </div>
        )}

      </div>
    </nav>
  )
}

export default Navbar
