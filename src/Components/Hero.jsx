import { Search } from "lucide-react";
import { Menu } from "lucide-react";
import { Phone } from "lucide-react";

export default function Hero() {
    return (
        <section className=" p-5 overflow-hidden">

            <div>

                <div className="font-semibold text-lg">
                    Health solution <br />
                    made simple👩‍⚕️
                </div>

                {/*<img*/}
                {/*    className="w-7 h-8 object-cover rounded-full mt-6 -ml-5 "*/}
                {/*    src="https://th.bing.com/th/id/OIP.zEnScPNkyUIkfdkPJejXiAHaHa?w=181&h=181&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3"*/}
                {/*    alt="Doctor"*/}
                {/*/>*/}

                <div className="flex items-center bg-white h-10 px-4 py-2 rounded text-gray-600 mt-3">
                    <Search size={21} className="text-gray-700 mr-1" />
                    <span className="text-gray-300 text-sm font-medium">health packages</span>
                    <Menu size={21} className="text-gray-700 bg-gray-200 ml-auto" />

                </div>

            </div>

            <div className="mt-6">
                <h2 className="font-semibold text-base">
                    Upcoming Schedule
                </h2>

                <div className="flex mt-3 p-4 pt-2  bg-blue-500 h-30 rounded">
                    <img src="https://th.bing.com/th/id/OIP.rAJyVncaFccmEr9AaI9GRQHaHa?w=167&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3"
                             alt="profile" className="w-11 h-12 rounded-full object-cover" />

                    <div className="flex flex-col ml-2 items-center text-white">
                        <span className="font-semibold">
                            Elizabeth Henry
                        </span>
                        <br />
                        <span className="text-sm text-blue-100  -mt-7">
                            Nixon care hospital
                        </span>
                    </div>
                    <Phone size={21} className="text-white ml-auto items-center" />

                </div>
            </div>

        </section>
    );
}
