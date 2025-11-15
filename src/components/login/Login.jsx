import { useState } from "react";
import { EyeSlashIcon, EyeIcon } from "@heroicons/react/24/solid";

import { Link } from "react-router-dom";

export function Login() {
  const [passwordShown, setPasswordShown] = useState(false);
  const togglePasswordVisiblity = () => setPasswordShown((cur) => !cur);

  return (
    <section className="flex justify-around h-screen text-center items-center p-5 bg-black">
      <div className=" flex flex-col text-center justify-center p-5 rounded-3xl md:w-6/12 lg:w-5/12 xl:w-4/12 h-full shadow shadow-indigo-200">
        <h1 className="text-3xl text-white text-center">Sign In</h1>
        <p className="text-xl text-opacity-60 text-white text-center">
          Enter Your Email and Password to Sign In
        </p>
        <form action="" className="flex flex-col py-3 gap-3 lg:gap-6">
          <div className="flex flex-col gap-1">
            <label htmlFor="email" className="text-start text-lg text-white">
              Email
            </label>
            <input
              type="email"
              name="email"
              id="email"
              className="rounded p-2 form-input"
              placeholder="name@mail.com"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="email" className="text-start text-lg text-white">
              Password
            </label>
            <input
              type="password"
              name="password"
              id="password"
              className="rounded p-2 form-input"
              placeholder="********"
            />
          </div>

          <div className="">
            <button
              type="button"
              className="w-full text-white font-bold p-3.5 rounded-xl border"
            >
              SIGN IN
            </button>
          </div>

          <div className="flex justify-end">
            <Link to="" className="text-white">
              Forget Password ?
            </Link>
          </div>

          <div className="">
            <button
              type="button"
              className="w-full text-white font-bold p-3.5 rounded-xl border"
            >
              SIGN IN WITH GOOGLE
            </button>
            <p className="text-white text-opacity-60 p-3">
              Not registered ?{" "}
              <Link to="/register" className="text-white font-bold">
                Create account
              </Link>{" "}
            </p>
          </div>
        </form>
      </div>
      <div className="h-full md:w-5/12 w-6/12 hidden md:block">
        <img
          className="w-full h-full rounded-3xl"
          src="https://www.material-tailwind.com/img/bg-sign-in.avif"
          alt=""
        />
      </div>
    </section>
  );
}

export default Login;
