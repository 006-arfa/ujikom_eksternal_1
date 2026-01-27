import "./App.css";
import letris from "./assets/letris.png";
import { FaLocationDot } from "react-icons/fa";


function App() {
  return (
    <>
      <div className="bg-[#9c0908] h-10 w-full grid grid-cols-2 content-center px-20">
        <p className="col-span-1 text-white text-start"><FaLocationDot />Tangerang Selatan</p>
        <p className="col-span-1 text-white text-end">menu & search bar</p>
      </div>
      <div className="flex flex-row h-auto px-20 bg-white">
        <div className="bg-[#ffffff] flex justify-start justify-items-center text-white basis-1/4">
          <img width={100} height={100} src={letris} alt="" className="" />
        </div>
        <div className="bg-[#ffffff] flex justify-start justify-items-center text-balck basis-2/4">
          <div className=""></div>
        </div>
        <div className="bg-[#0a0869] flex justify-center justify-items-center text-white basis-1/4 ">
          <p className="content-center text-center">
            enrollment
          </p>
        </div>
      </div>
    </>
  );
}

export default App;
