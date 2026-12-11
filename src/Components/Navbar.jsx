import { Bell, ChevronDown } from "lucide-react";

export default function Navbar(){
    return(
        <nav className="flex items-center justify-between  p-4">
            <div className="w-12 h-12 rounded-full ">
                <img src="https://th.bing.com/th/id/OIP.RLquPRs_tN4rA6t8W-onAwHaHa?w=179&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3"
                     alt="profile" />
            </div>

            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full text-gray-600">
                Abuja,Nigeria
                <ChevronDown size={16} />
            </div>

            <div className="bg-white p-3 rounded-full ">
                <Bell size={21} className="text-gray-700" />

            </div>

        </nav>
    )
}