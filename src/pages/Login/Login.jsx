import React from "react";
import { FcGoogle } from "react-icons/fc";
import { Link } from "react-router";

const Login = () => {
  return (
    <div className="flex justify-center items-center min-h-screen text-primary">
      <div className="card bg-base-100 w-full max-w-2xl shrink-0 shadow-2xl p-18">
        <h1 className="text-3xl font-semibold text-center">
          Login your account
        </h1>
        <div className="border border-base-300 my-10"></div>
        <form className="card-body p-0">
          <fieldset className="fieldset">
            <label className="label">Email</label>
            <input
              type="email"
              name="email"
              className="input w-full bg-base-200 border-none rounded-lg"
              placeholder="Enter your email address"
            />
            <div className="relative">
              <label className="label">Password</label>
              <input
                name="password"
                className="input w-full bg-base-200 border-none rounded-lg"
                placeholder="Enter your password"
              />
              <button
                type="button"
                className="absolute top-8 right-3 text-sm"
              ></button>
            </div>
            <button type="button" className="link link-hover text-left">
              Forget Password?
            </button>
            <button className="btn btn-primary mt-4">Login</button>
          </fieldset>
        </form>
        <p className="flex justify-center text-md font-bold">or</p>
        {/* Google */}
        <button
          type="button"
          className="btn bg-white btn-outline text-black border-[#e5e5e5]"
        >
          <FcGoogle size={24} /> Login with Google
        </button>
        <p className="mt-5 text-xs text-center">
          Dont’t Have An Account ?{" "}
          <Link className="text-secondary hover:underline" to="/signup">
            SignUp
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
