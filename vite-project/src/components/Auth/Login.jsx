import React from "react";
import { useState } from "react";
const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const submitHandler = (e) => {
    e.preventDefault();
    console.log("Your email is: ", email);
    console.log("Your password is: ", password);
    setEmail("");
    setPassword("");
  };
  return (
    <div className="flex items-center justify-center h-screen w-screen">
      <div className="border-2 border-emerald-600 rounded-xl p-20">
        <form
          className="flex flex-col items-center justify-center"
          onSubmit={(e) => {
            submitHandler(e);
          }}
        >
          <input
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
            }}
            required
            className="outline-none border-2 border-emerald-500 rounded-full px-4 py-3 bg-transparent placeholder:text-gray-400 text-xl"
            type="email"
            placeholder="Enter your e-mail"
          />
          <input
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
            }}
            required
            className=" outline-none border-2 border-emerald-500 rounded-full px-4 py-3 bg-transparent placeholder:text-gray-400 mt-3 text-xl"
            type="password"
            placeholder="Enter your password"
          />
          <button className="bg-emerald-600 mt-3 border-none  rounded-full px-4 py-3   text-xl placeholder:text-white">
            Log In
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
