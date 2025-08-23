import  { Toaster } from 'react-hot-toast';
import { Link, Outlet } from 'react-router-dom';
import { logoutUser } from '../store/slices/auth/auth.slice';
import { useDispatch } from 'react-redux';

export const Userlayout = () => {
  const dispatch = useDispatch();

  const handleLogoutClick = () => {
    console.log('logout clicked');
    dispatch(logoutUser());
  }

  return (
    <>
    <div className='' >
      <nav className='flex items-center justify-between' >
        <div className='w-96 flex justify-evenly' >
          <Link className='hover:bg-violet-600' to='/user/home'> Home </Link>
          <Link className='hover:bg-violet-600' to='/user/about'> About </Link>
          <Link className='hover:bg-violet-600' to='/user/contact'> Contact us </Link>
          <Link className='hover:bg-violet-600' to='/user/services'> Services </Link>
          </div>
          <div>
            <button className='bg-amber-300 px-1 py-0.5 text-black rounded-md cursor-pointer' onClick={handleLogoutClick} >logout</button>
          </div>
      </nav>
      <Outlet/>
    </div>
    <Toaster/>
    </>
  )
}
