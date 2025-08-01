import { useState } from "react";
import { MdMenu } from "react-icons/md";
import { CiLogout } from "react-icons/ci";
import ResponsiveMenu from "./ResponsiveMenu";

export const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav className="flex justify-between items-center bg-white w-[95%] m-auto mt-5 rounded-[20px] py-4  ">
        <h1 className="text-2xl pl-5 min-[320px]:text-sm">Logo</h1>
        {/* <div className="text-2xl flex items-center gap-2 font-bold uppercase  ">
          <h1>Logo</h1>
          <p>Gym</p>
        </div> */}

        {/* <div className="hidden md:block">
            <ul className="flex items-center gap-6"></ul>
          </div> */}

        <h1>Brazil</h1>

        <div className="pr-5 hidden md:block ">
          <button className="text-2xl hover:bg-amber-400 hover:text-white rounded-full p-2 duration-200">
            <CiLogout />
          </button>
        </div>

        <div className="md:hidden pr-5 " onClick={() => setOpen(!open)}>
          <button className="text-4xl cursor-pointer min-[320px]:text-3xl">
            <MdMenu />
          </button>
        </div>
        {/* </div> */}
      </nav>
      <ResponsiveMenu open={open} />
    </>
  );
};
