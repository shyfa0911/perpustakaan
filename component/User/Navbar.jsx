import Link from "next/link";
import { FiBell, FiUser, FiSearch } from "react-icons/fi";
export default function Navbar() {
  return (
    <>
      <div className="w-full px-6 py-4 flex justify-between items-center">
        <div className="flex items-center bg-[#0d1b2a] px-4 py-2 rounded-full w-96 shadow">
          <input
            type="text"
            placeholder="Search"
            className="text-white w-full text-sm outline-none"
          />
          <FiSearch className="text-white mr-2" />
        </div>

        <div className="flex items-center gap-6 text-2xl text-gray-700">
          <Link href={"/user/notifikasi"}>
            <FiBell className="cursor-pointer hover:text-blue-500" />
          </Link>
          <Link href={"/user/profile"}>
            <FiUser className="cursor-pointer hover:text-blue-500" />
          </Link>
        </div>
      </div>
    </>
  );
}
