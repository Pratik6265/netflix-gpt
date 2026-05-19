import { useRef, useState } from 'react';
import Header from './Header';
import checkValidData from '../utils/validation.js'
import { auth } from '../utils/firebase.js'
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addUser } from '../utils/userSlice.js';

const Login = () => {
  const [isSignIn, setIsSignIn] = useState(true);
  const email = useRef(null)
  const name = useRef(null)
  const password = useRef(null)
  const [errorMessage, setErrorMessage] = useState(null)
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const toggleSignPage = () => {
    setIsSignIn(!isSignIn);
  };
  const handleButtonClick = () => {
    const UserEmail = email.current.value
    const UserPassword = password.current.value
    const UserName = name.current?.value
    const message = checkValidData(UserEmail, UserPassword, UserName, !isSignIn)
    setErrorMessage(message)
    if (message) return;
    if (!isSignIn) {
      createUserWithEmailAndPassword(auth, UserEmail, UserPassword)
        .then((userCredential) => {
          const user = userCredential.user;
          updateProfile(user, {
          displayName: UserName, photoURL: "https://media.licdn.com/dms/image/v2/D4D35AQF_QEcW-rxtGA/profile-framedphoto-shrink_800_800/B4DZgtJ10MHwAg-/0/1753104211624?e=1779717600&v=beta&t=PVzPYwlSsd20d_TVU2x2OD6NSes6n2kuKzx-e_sLBAM"
          }).then(() => {
            const {uid, email, displayName, photoURL} = auth.currentUser;
            dispatch(addUser({uid, email, displayName, photoURL}));
            navigate('/browse')
          }).catch((error) => {
            setErrorMessage(error.message)
          });
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          setErrorMessage(errorCode + "--" + errorMessage)
        });
    } else {
      signInWithEmailAndPassword(auth, UserEmail, UserPassword)
        .then((userCredential) => {
          const user = userCredential.user;
          console.log(user)
          navigate('/browse')
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          setErrorMessage(errorCode + "--" + errorMessage)
        });
    }
  }
  return (
    <div>
      <div className="absolute">
        <Header />
        <img
          src="https://assets.nflxext.com/ffe/siteui/vlv3/435e8bb8-7f1b-49cb-8da8-bff997124294/web/IN-en-20260511-TRIFECTA-perspective_ec39852e-0b48-4e8a-b415-dd8376cd83ce_large.jpg"
          alt="logo"
        />
      </div>
      <form
        onSubmit={(e) => { e.preventDefault() }}
        action=""
        className="absolute bg-black p-12 w-3/12 my-36 mx-auto right-0 left-0 text-white bg-opacity-80"
      >
        <h1 className="text-3xl font-semibold py-2">
          {isSignIn ? 'Sign In' : 'Sign Up'}
        </h1>
        {!isSignIn && <input
          type="text"
          ref={name}
          placeholder="Full Name"
          className="p-4 my-4 w-full bg-gray-800 rounded-sm h-12"
          name=""
          id=""
        />}
        <input
          type="text"
          ref={email}
          placeholder="Email Address"
          className="p-4 my-4 w-full bg-gray-800 rounded-sm h-12"
          name=""
          id=""
        />
        <input
          type="password"
          ref={password}
          placeholder="Password"
          className="p-4 my-4 w-full bg-gray-800 rounded-sm h-12"
          name=""
          id=""
        />
        <p className='text-red-700 font-bold text-lg py-3'>{errorMessage}</p>
        <button
          className="p-4 my-6 w-full bg-red-700 rounded-md "
          type="submit"
          onClick={handleButtonClick}
        >
          {isSignIn ? 'Sign In' : 'Sign Up'}
        </button>
        <p className="cursor-pointer" onClick={toggleSignPage}>
          {isSignIn
            ? 'New to Netfilx? Sign Up Now'
            : 'Already Registered! Sign In Now'}
        </p>
      </form>
    </div>
  );
};

export default Login;
