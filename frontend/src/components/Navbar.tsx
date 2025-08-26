import React from "react";
import { IoPersonCircle, IoSettingsSharp, IoWallet } from "react-icons/io5";
import { SiThunderstore } from "react-icons/si";
import { IoMdChatboxes } from "react-icons/io";
import { GrTask } from "react-icons/gr";

const Navbar = () => {
  return (
    <div className="h-screen w-full bg-custom-grey flex flex-col justify-between items-center py-5">
      <div className="w-full h-[30%]  flex flex-col items-center justify-between">
        <GrTask size={20} color="white" />
        <IoWallet size={20} color="white" />
        <SiThunderstore size={20} color="white" />
        <IoMdChatboxes size={20} color="white" />
      </div>
      <div className="  w-full h-[10%] flex flex-col items-center justify-between">
        <IoSettingsSharp size={23} color="white" />
        <IoPersonCircle size={23} color="white" />
      </div>
    </div>
  );
};

export default Navbar;
