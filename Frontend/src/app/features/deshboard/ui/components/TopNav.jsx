import React from 'react'
import { Bell, Menu,MoonStar, Search, Sun} from "lucide-react"
import { useDispatch, useSelector } from 'react-redux'
import { toggleTheme } from '../../../../shared/state/themeSlice'
const TopNav = () => {
    let { mode } = useSelector((store) => store.theme)
    let dispatch = useDispatch()
    let handleThemeChange = () => {
        dispatch(toggleTheme())
    }
    return (
        <div className='flex justify-between bg-[--bg-card] items-center'>
            <div className='flex items-center px-3 py-1.5 gap-4 w-[35%] rounded-xl bg-[var(--bg-card)]  border border-gray-600'>
                <Search className='placeholder:text-[var(--text-secondary)]' size={22} />
                <input className='outline-0 w-full text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]' type="text" placeholder='Search workspace..' />
            </div>
            <div className='flex gap-4'>
                <button onClick={handleThemeChange}>{mode === 'dark' ? (
                    <Sun size={23} className="text-amber-600" />
                ) : (
                    <MoonStar size={23} className="text-blue-900" />
                )}</button>
                <Bell size={23} />
                <Menu size={23} />
            </div>
        </div>
    )
}

export default TopNav
