import logo from "../assets/alibaba_logo.png";
import { IoEarth } from "react-icons/io5";
import { LuShoppingCart } from "react-icons/lu";
import { FaUser } from "react-icons/fa6";
import { FaRegMoon } from "react-icons/fa";
import InputSearchBar from "../features/searchBar/inputSearchBar";
const Header = () => {
  return (
    <nav className="p-2 w-full shadow-2xl">
      <div className="flex justify-between items-center">
        <div className="flex p-5">
          <img alt="logo" src={logo} className="w-64" />
          <InputSearchBar />
        </div>
        <div className="flex justify-between items-center p-5">
          <FaRegMoon className="ml-2 mr-6" size={24} />
          <IoEarth className="ml-2 mr-6" size={24} />
          <LuShoppingCart className="ml-2 mr-6" size={24} />
          <FaUser className="ml-2 mr-6" size={24} />

          <button className="ml-2 mr-6 bg-orange-400 p-2 rounded-lg">
            Create Account
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Header;
