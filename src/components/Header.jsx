import React, { useEffect, useState } from 'react'
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from '../utils/firebase';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addUser, removeUser } from '../utils/userSlice';
import { LANGUAGES, LOGO } from '../utils/constant';
import { toggleGptSearchView } from '../utils/gptSlice';
import { changeLanguage } from '../utils/configSlice';

const Header = () => {
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);
  const user = useSelector((store) => store.user)
  const dispatch = useDispatch();
  const gptSearch = useSelector((store) => store.gpt.ShowGptSearch)

  const handleGptSearchButton = () => {
    // navigate('/gptsearch')
    dispatch(toggleGptSearchView())
  }
  const handleSignout = () => {
    signOut(auth).then(() => {
    }).catch((error) => {
      navigate('/error')
    });
  }
  const handleLanguageChange = (e) => {
    dispatch(changeLanguage(e.target.value));
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        const { uid, email, displayName, photoURL } = user;
        dispatch(addUser({ uid, email, displayName, photoURL }));
        navigate('/browse');
      } else {
        dispatch(removeUser());
        navigate('/');
      }
    });
    //unsubscribe when component unmount
    return () => unsubscribe();
  }, []);

  return (
    <div className='w-screen absolute px-8 py-2 bg-gradient-to-b from-black z-10 flex justify-between items-center'>

      <img
        src={LOGO}
        className='w-44'
        alt='logo'
      />
      {user &&
        <div className='relative flex items-center gap-4'>

          {gptSearch && (
            <select
              className='px-3 py-2 rounded-lg bg-gray-800 text-white'
              onChange={handleLanguageChange}
            >
              {LANGUAGES.map((lang) => (<option key={lang.identifier} value={lang.identifier} > {lang.name} </option>))}
            </select>
          )}

          <button
            className={`py-2 px-4 rounded-lg text-white transition-colors duration-300 ${gptSearch
                ? 'bg-red-600 hover:bg-red-700'
                : 'bg-purple-600 hover:bg-purple-700'
              }`}
            onClick={handleGptSearchButton}
          >
            {gptSearch ? 'Home Page' : 'GPT Search'}
          </button>

          <img
            alt='user logo'
            className='w-10 rounded-md cursor-pointer'
            src={user?.photoURL}
            onClick={() => setShowDropdown(!showDropdown)}
          />
          {showDropdown && (
            <div className='absolute right-0 top-full mt-2 bg-black text-white rounded-md shadow-lg w-32'>
              <button className='w-full text-left px-4 py-2 hover:bg-gray-800' onClick={handleSignout}>
                Sign Out
              </button>
            </div>
          )}

        </div>
      }

    </div>
  )
}

export default Header