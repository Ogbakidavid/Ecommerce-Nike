import Logo from '../../assets/sneakers.png';
import { Search } from 'lucide-react';
import { useState, useEffect } from 'react';

export const Navbar = ({ onNavClick }) => {
    // const [isFocused, setIsFocused] = useState(false);
    // const [searchValue, setSearchValue] = useState('');
    const [isSticky, setIsSticky] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsSticky(window.scrollY > 40)
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll)
    }, []);

    return (
    <header className={`text-white z-50 bg-[#111] py-[28px] fixed top-0 w-full ${isSticky ? 'shadow-md' : ''}`}>
        {/* Desktop View */}
        <nav className='container mx-auto flex items-center justify-between px-4'>
            <a href="">
                <img src={Logo} alt="logo" className='w-32 object-contain object-center' />
            </a>

            <div className='bg-[#808080] rounded-[12px] px-8 py-2 flex items-center gap-2 relative '>
                {/* <label 
                htmlFor="search" 
                className={`
                    absolute left-10 transition-all duration-200
                    pointer-events-none 
                    ${isFocused || searchValue
                        ? 'top-[0] text-sm text-[#d3d3d3]'
                        : 'top-3 text-sm text-[#d3d3d3]'
                    }
                `}
                >
                    Search...
                </label> */}
                <input 
                type="search" 
                name="search" 
                id="search"
                className='outline-0 border-0 bg-transparent w-42 text-sm text-[#d3d3d3]'
                placeholder='Search...'
                // onFocus={() => setIsFocused(true)}
                // onBlur={() => setIsFocused(false)}
                // value={searchValue}
                // onChange={e => setSearchValue(e.target.value)}
                />
                <Search className='w-6 h-6 text-[#d3d3d3]'/>
            </div>

            <a href="" className='capitalize text-[20px] border-b-[2px] border-green-500'>limited offer!</a>
        </nav>
        <div className='flex justify-center items-center gap-15 uppercase text-[#d3d3d3] pt-4 cursor-pointer'>
            <h3 className='text-xl' onClick={() => onNavClick('air force new season', 'air force')}>air force</h3>
            <h3 className='text-xl' onClick={() => onNavClick('air jordan new season', 'air jordan')}>jordan</h3>
            <h3 className='text-xl' onClick={() => onNavClick('blazer new season', 'blazer')}>blazer</h3>
            <h3 className='text-xl' onClick={() => onNavClick('crater new season', 'crater')}>crater</h3>
            <h3 className='text-xl' onClick={() => onNavClick('hippie new season', 'hippie')}>hippie</h3>
        </div>
    </header>
    )
}

export default Navbar;
