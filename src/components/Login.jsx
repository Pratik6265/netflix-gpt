import { useState } from 'react';
import Header from './Header';

const Login = () => {
  const [isSignIn, setIsSignIn] = useState(true);
  const toggleSignPage = () => {
    setIsSignIn(!isSignIn);
  };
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
        action=""
        className="absolute bg-black p-12 w-3/12 my-36 mx-auto right-0 left-0 text-white bg-opacity-80"
      >
        <h1 className="text-3xl font-semibold py-2">
          {isSignIn ? 'Sign In' : 'Sign Up'}
        </h1>
        {!isSignIn && <input
          type="text"
          placeholder="Full Name"
          className="p-4 my-4 w-full bg-gray-800 rounded-sm h-12"
          name=""
          id=""
        />}
        <input
          type="text"
          placeholder="Email Address"
          className="p-4 my-4 w-full bg-gray-800 rounded-sm h-12"
          name=""
          id=""
        />
        <input
          type="password"
          placeholder="Password"
          className="p-4 my-4 w-full bg-gray-800 rounded-sm h-12"
          name=""
          id=""
        />
        <button
          className="p-4 my-6 w-full bg-red-700 rounded-md "
          type="submit"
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
