import React, { useContext } from "react";
import runChat from "../../config/gemini";
import ReactMarkdown from "react-markdown";
import { Context } from "../../context/Context";
import { MdOutlineWbSunny } from "react-icons/md";
import { LuSunMoon } from "react-icons/lu";
// import { getAIResponse } from "../../config/gemini";
import { assets } from "../../assets/assets";

const Main = () => {
  const {
    previousPrompt,
    setPreviousPrompt,
    onSent,
    typedText,
    setRecentPrompt,
    recentPrompt,
    showResult,
    loading,
    resultData,
    input,
    dark,
    setDark,
    setInput,
    toggleTheme,
  } = useContext(Context);

  return (
    <div
      className={`main flex flex-1 flex-col ite min-h-screen pb-[15vh] h-screen relative ${dark ? "bg-[#000000]" : "bg-white"}`}
    >
      <div className="nav flex  justify-between items-center p-[20px] text-2xl text-[#585858] ">
        <p className={`${dark ? "text-[#C4C7B9]" : ""} font-semibold`}>
          Gemini
        </p>
        <div className="flex gap-5 justify-center items-center">
          <div
            onClick={toggleTheme}
            className="cursor-pointer hover:bg-[#e6eaf1] rounded-full h-10 w-10 flex items-center justify-center"
          >
            {dark ? <LuSunMoon /> : <MdOutlineWbSunny />}
          </div>
          <img
            className="w-[40px] h-[40px] rounded-full cursor-pointer border-2 "
            src={assets.user_icon}
            alt="Profile"
          />
        </div>
      </div>
      <div className="main-container flex flex-col items-center overflow-y-scroll hide-scrollbar p-2   h-[80vh]  max-w-[900px] m-auto">
        {!showResult ? (
          <>
            <div className="greet my-[50px] mx-[0px] text-[#c4c7c5] font-semibold p-[20px] text-2xl sm:text-5xl">
              <p>
                <span className="bg-gradient-to-l from-[#ff5546] to-[#4b90ff] bg-clip-text text-transparent">
                  Hello, Faizal.
                </span>
              </p>
              <p>How can I help you today?</p>
            </div>
            <div className="cards sm:grid lg:grid-cols-4 sm:grid-cols-2 gap-[15px] p-[20px] hidden ">
              <div
                onClick={() => {
                  setInput("Suggest buiteful places to see road");
                }}
                className="card hover:bg-[#dfe4ea] h-[200px] p-[15px] bg-[#f0f4f9] relative rounded-lg cursor-pointer hover:shadow transition-all duration-800 flex flex-col justify-around items-center gap-10"
              >
                <p className="text-[#585858]">
                  Suggest buiteful places to see road
                </p>
                <img
                  className="bg-white rounded-full p-2 w-10 h-10 absolute top-[75%] left-[75%]"
                  src={assets.compass_icon}
                />
              </div>
              <div
                onClick={() => {
                  setInput(
                    "Give me some idea to standout from other people in Linkedn",
                  );
                }}
                className="card hover:bg-[#dfe4ea] h-[200px] p-[15px] bg-[#f0f4f9] relative rounded-lg cursor-pointer hover:shadow transition-all duration-800 flex flex-col justify-around items-center gap-10"
              >
                <p className="text-[#585858]">
                  Give me some idea to standout from other people in Linkedn
                </p>
                <img
                  className="bg-white rounded-full p-2 w-10 h-10 absolute top-[75%] left-[75%]"
                  src={assets.bulb_icon}
                />
              </div>
              <div
                onClick={() => {
                  setInput("I am feeling happy today");
                }}
                className="card hover:bg-[#dfe4ea] h-[200px] p-[15px] bg-[#f0f4f9] relative rounded-lg cursor-pointer hover:shadow transition-all duration-800 flex flex-col justify-around items-center gap-10"
              >
                <p className="text-[#585858]">I am feeling happy today!</p>
                <img
                  className="bg-white rounded-full p-2 w-10 h-10 absolute top-[75%] left-[75%]"
                  src={assets.message_icon}
                />
              </div>
              <div
                onClick={() => {
                  setInput("What is React js and its benifits");
                }}
                className="card hover:bg-[#dfe4ea] h-[200px] p-[15px] bg-[#f0f4f9] relative rounded-lg cursor-pointer hover:shadow transition-all duration-800 flex flex-col justify-around items-center gap-10"
              >
                <p className="text-[#585858]">
                  What is React js and its benifit
                </p>
                <img
                  className="bg-white rounded-full p-2 w-10 h-10 absolute top-[75%] left-[75%]"
                  src={assets.code_icon}
                />
              </div>
            </div>
          </>
        ) : (
          <>
            <div
              className={`result hide-scrollbar w-[80vw] sm:w-[50vw] md:p-4 p-1 rounded-lg ${dark ? "bg-black text-white" : "bg-[#f0f4f9]"}  `}
            >
              <div className="result-title w-full flex sm:gap-5 gap-1 items-center mb-5">
                <img
                  className="w-12 h-12 rounded-full border-2 "
                  src={assets.user_icon}
                  alt=""
                />
                <p className="text-2xl font-bold">{recentPrompt}</p>
              </div>
              <div className="result-data p-2  flex sm:w-full">
                <img className="h-10 w-10 " src={assets.gemini_icon} alt="" />
                {loading ? (
                  <>
                    <div className="loader w-[90%] flex flex-col gap-2.5">
                      <hr className="rounded-sm border-none bg-gradient-to-r from-[#9ed7ff] via-[#f6f7f8] to-[#ffffff] bg-size h-5 animate-pulse" />
                      <hr className="rounded-sm border-none bg-gradient-to-r from-[#9ed7ff] via-[#f6f7f8] to-[#ffffff] bg-size h-5 animate-pulse" />
                      <hr className="rounded-sm border-none bg-gradient-to-r from-[#9ed7ff] via-[#f6f7f8] to-[#ffffff] bg-size h-5 animate-pulse" />
                    </div>
                  </>
                ) : (
                  <div className="prose max-w-none break-words overflow-x-hidden ">
                    <ReactMarkdown>{typedText}</ReactMarkdown>
                  </div>
                )}
              </div>
            </div>
          </>
        )}

        <div className=" main-bottom absolute bottom-0 w-full  lg:max-w-[900px] py-0 px-[20px] m-auto">
          <div
            className={`search-box flex items-center justify-between gap-[20px] ${dark ? "bg-[#1E1F20]  text-white" : "bg-[#f0f9f4]"}  px-[20px] py-[10px] rounded-full`}
          >
            <input
              onChange={(e) => setInput(e.target.value)}
              value={input}
              className="border-none outline-0 w-full p-2"
              type="text"
              placeholder="Enter a prompt here"
            />
            <div className="flex gap-3  items-cente px-4">
              <img
                className="w-[24px] sm:block hidden cursor-pointer"
                src={assets.gallery_icon}
                alt=""
              />
              <img
                className="w-[24px] sm:block hidden cursor-pointer"
                src={assets.mic_icon}
                alt=""
              />
              <img
                onClick={() => onSent()}
                className="w-[24px] cursor-pointer"
                src={assets.send_icon}
                alt=""
              />
            </div>
          </div>
          <p
            className={`bottom-info lg:text-md text-xs font-light text-center my-[15px] ${dark ? "text-white" : ""}`}
          >
            Gemini may display inaccurate info, including about people, so
            double-check its responses. Your privacy and Gimini Apps
          </p>
        </div>
      </div>
    </div>
  );
};

export default Main;
