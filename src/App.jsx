import React, { useState } from "react";
import "animate.css";
import { ArrowRight, Cannabis, Copy } from "lucide-react";
import { toast, ToastContainer } from "react-toastify";

const App = () => {
  const pattern =
    "f8@Q!Z2k$M%R7xE#P9a^B&*C3H(yW_+L]J{D}S|5;T,?U:V=I0.N<4>mA-1O6l)K";
  const [password, setPassword] = useState("");

  const generatePassword = (e) => {
    e.preventDefault();
    let p = "";
    const len = e.target[0].value;
    const patternLength = pattern.length - 1;

    for (let i = 0; i < len; i++) {
      const randomIndex = Math.floor(Math.random() * patternLength);
      p = p + pattern[randomIndex];
    }
    setPassword(p);
  };

  const copyPassword = () => {
    navigator.clipboard.writeText(password);
    toast.success("Password copied!", {
      position: "top-center",
    });
  };

  return (
    <div className=" h-screen bg-linear-to-br from-slate-900 via-rose-900 to-slate-900 flex justify-center items-center ">
      <div className="flex flex-col items-center gap-3 animate__animated animate__zoomIn p-16 w-lg bg-linear-to-br from-slate-800 via-rose-800 to-slate-800 border border-white/20 shadow-xl">
        <Cannabis className="w-12 h-12 text-white" />
        <h1 className="text-3xl font-bold text-white ">Password Generator</h1>
        <form className="w-full mt-6" onSubmit={generatePassword}>
          <input
            placeholder="Enter password length"
            type="number"
            className="w-full focus:outline-white text-white bg-black/10 p-3 rounded-lg border border-white/20"
          />
          <button className="bg-green-500 font-medium text-white hover:scale-105 duration-300 rounded-lg flex items-center py-3 px-8 mt-5 w-full justify-center">
            Generate Strong Password
            <ArrowRight />
          </button>
        </form>
        {password !== "" && (
          <div className="p-3 rounded-lg bg-black/20 text-white w-full flex items-center justify-between mt-4 ">
            <p>{password}</p>
            <Copy
              className="w-4 h-4 hover:scale-115 duration-300"
              onClick={() => copyPassword(password)}
            />
          </div>
        )}
      </div>
      <ToastContainer />
    </div>
  );
};

export default App;
