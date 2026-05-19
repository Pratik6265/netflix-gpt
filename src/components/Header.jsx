import React, { useState } from 'react'
import { signOut } from "firebase/auth";
import { auth } from '../utils/firebase';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const Header = () => {
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);
  const user = useSelector((store) => store.user)
    const handleSignout = () => {
      signOut(auth).then(() => {
        navigate("/")
      }).catch((error) => {
        navigate('/error')
      });
    }

  return (
    <div className='w-screen absolute px-8 py-2 bg-gradient-to-b from-black z-10 flex justify-between items-center'>

      <img
        src='https://help.nflxext.com/helpcenter/OneTrust/oneTrust_production_2026-05-14/consent/87b6a5c0-0104-4e96-a291-092c11350111/019ae4b5-d8fb-7693-90ba-7a61d24a8837/logos/dd6b162f-1a32-456a-9cfe-897231c7763c/4345ea78-053c-46d2-b11e-09adaef973dc/Netflix_Logo_PMS.png'
        className='w-44'
        alt='logo'
      />
      {user && 
      <div className='relative'>

        <img
          alt='user logo'
          className='w-10 rounded-md cursor-pointer'
          src={user?.photoURL}
          onClick={() => setShowDropdown(!showDropdown)}
        />

        {showDropdown && (
          <div className='absolute right-0 mt-2 bg-black text-white rounded-md shadow-lg w-32'>
            <button className='w-full text-left px-4 py-2 hover:bg-gray-800' onClick={handleSignout}>
              Sign Out
            </button>
          </div>
        )}

      </div>}

    </div>
  )
}

export default Header