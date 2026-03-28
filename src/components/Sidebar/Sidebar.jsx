import React, { useContext, useState } from "react";
import { Context } from "../../context/Context";
import { assets } from "../../assets/assets";
const Sidebar = () => {
  const [extended, setExtended] = useState(false);

  const loadPrompt = async (prompt) => {
    setRecentPrompt(prompt);
    await onSent(prompt);
  };

  const { previousPrompt, onSent, setRecentPrompt, dark } = useContext(Context);

  return (
    <div
      className={`side-bar  outfit-Primary transition-all duration-300 ease-in-out py-[25px] w-fit px-[16px] min-h-screen flex flex-col justify-between ${dark ? "bg-[#1E1F20] text-white" : "bg-[#f0f4f9]"}  [&_img]:w-[20px]`}
    >
      <div className="top">
        <img
          onClick={() => setExtended(!extended)}
          className="menu block active:-scale-y-90 transition-all duration-700 ease-in-out h-8 w-10  ml-[10px] cursor-pointer "
          src={assets.menu_icon}
          alt="menu-icon"
        />
        <div
          className={`new-chat mt-[30px] inline-flex items-center gap-[10px] text-center justify-center px-[10px] w-full py-[15px] ${dark ? "bg-[#2C2D2D] text-white" : "bg-[#e6eaf1]"} rounded-full cursor-pointer text-sm text-gray-500`}
        >
          <img src={assets.plus_icon} alt="" />
          {extended ? <p>New Chat</p> : null}
        </div>
        {extended ? (
          <div className="recent flex flex-col ">
            <p className="recent-title  mt-[30px] my-[20px]">Recent</p>

            {previousPrompt?.map((item, index) => {
              return (
                <div
                  onClick={() => loadPrompt(item)}
                  key={index}
                  className="recent-entry  flex items-start gap-[10px] px-[20px] py-[10px] rounded-2xl cursor-pointer hover:bg-[#e2e6eb] text-[#282828]"
                >
                  <img src={assets.message_icon} alt="" />
                  <p className="truncate">{item}</p>
                </div>
              );
            })}
          </div>
        ) : null}
      </div>
      <div className="buttom flex flex-col  ">
        <div
          className={`buttom-item flex  items-center gap-[10px] px-[20px] py-[10px] rounded-full cursor-pointer ${dark ? "text-white hover:bg-[#2C2D2D]" : "hover:bg-[#e2e6eb] text-[#282828]"} `}
        >
          <img src={assets.question_icon} alt="" />
          {extended ? <p>Help</p> : null}
        </div>
        <div
          className={`buttom-item flex  items-center gap-[10px] px-[20px] py-[10px] rounded-full cursor-pointer ${dark ? "text-white hover:bg-[#2C2D2D]" : "hover:bg-[#e2e6eb] text-[#282828]"} `}
        >
          <img src={assets.history_icon} alt="" />
          {extended ? <p>Activity</p> : null}
        </div>
        <div
          className={`buttom-item flex  items-center gap-[10px] px-[20px] py-[10px] rounded-full cursor-pointer ${dark ? "text-white hover:bg-[#2C2D2D]" : "hover:bg-[#e2e6eb] text-[#282828]"} `}
        >
          <img src={assets.setting_icon} alt="" />
          {extended ? <p>Setting</p> : null}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
