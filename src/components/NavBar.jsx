import React from 'react'
import { navLinks } from '../constants'

const NavBar = () => {
  return (
   <header>
       <nav>
             <img src="/logo.svg" alt="Apple logo"/>
             <ul>
                {
                    navLinks.map(({label})=>(
                        <li key={label}>
                            <a href={`/label`}>{label}</a>
                        </li>

                    ))
                }
             </ul>
             <div className='flex gap-3'>
                <img src="/search.svg" alt="Search icon" />
                <img src="/cart.svg" alt="Cart icon" />
             </div>
             
       </nav>
   </header>
  )
}

export default NavBar
