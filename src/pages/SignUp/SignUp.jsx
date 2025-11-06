import React, { use } from "react";
import { FcGoogle } from "react-icons/fc";
import { Link } from "react-router";
import { AuthContext } from "../../Authentication/AuthContext";
import toast, { Toaster } from "react-hot-toast";

const SignUp = () => {
  const { createUser, signInWithGoogle } = use(AuthContext);

  const handleSignUp = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const photoURL = e.target.photoURL.value;
    const password = e.target.password.value;
    console.log(name, email, photoURL, password);
    createUser(email, password);

    e.target.reset();
  };

  const handleSignInWithGoogle = () => {
    signInWithGoogle().then((result) => {
      toast.success("Successfully SignIn!");
      console.log(result);
      const newUserData = {
        name: result.user.displayName,
        email: result.user.email,
        photoURL: result.user.photoURL,
      };
      console.log(newUserData);

      fetch("http://localhost:3000/users", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(newUserData),
      })
        .then((res) => res.json())
        .then((data) => console.log("NewUser Data:", data));
    });
  };

  return (
    <div className="flex justify-center items-center min-h-screen text-primary">
      <Toaster />
      <div className="card bg-base-100 w-full max-w-2xl shrink-0 shadow-2xl p-18">
        <h1 className="text-3xl font-semibold text-center">
          Register your account
        </h1>
        <div className="border border-base-300 my-10"></div>
        <form onSubmit={handleSignUp} className="card-body p-0">
          <fieldset className="fieldset">
            <label className="label">Your Name</label>
            <input
              type="text"
              name="name"
              className="input w-full bg-base-200 border-none rounded-lg"
              placeholder="Enter your name"
              required
            />
            <label className="label">Photo URL</label>
            <input
              type="URL"
              name="photoURL"
              className="input w-full bg-base-200 border-none rounded-lg"
              placeholder="Enter your Photo URL"
            />
            <label className="label">Email</label>
            <input
              type="email"
              name="email"
              className="input w-full bg-base-200 border-none rounded-lg"
              placeholder="Enter your email address"
              required
            />
            <div className=" relative">
              <label className="label">Password</label>
              <input
                name="password"
                className="input w-full bg-base-200 border-none rounded-lg"
                placeholder="Enter your password"
                required
              />
              <button
                type="button"
                className="absolute top-8 right-3 text-sm"
              ></button>
            </div>
            <div></div>
            <button type="submit" className="btn btn-primary mt-4">
              SignUp
            </button>
            <p className="flex justify-center">or</p>
            {/* Google */}
          </fieldset>
        </form>
        <button
          onClick={handleSignInWithGoogle}
          type="button"
          className="btn bg-white btn-outline text-black border-[#e5e5e5]"
        >
          <FcGoogle size={24} /> Login with Google
        </button>
        <p className="mt-5 text-xs text-center">
          Already Have An Account ?{" "}
          <Link className="text-secondary hover:underline" to="/login">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignUp;
