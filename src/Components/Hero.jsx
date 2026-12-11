
import { Search, Menu, Phone, CalendarDays, Clock } from "lucide-react";

export default function Hero() {
    return (
        <section className="p-5 overflow-hidden">

            {/* Heading */}
            <div>
                <div className="font-semibold text-lg">
                    Health solution <br />
                    made simple👩‍⚕️
                </div>

                {/* Search bar */}
                <div className="flex items-center bg-white h-10 px-4 py-2 rounded text-gray-600 mt-3">
                    <Search size={21} className="text-gray-700 mr-2" />

                    <span className="text-gray-300 text-sm font-medium">
                        health packages
                    </span>

                    <Menu size={21} className="text-gray-700 bg-gray-200 ml-auto" />
                </div>
            </div>

            {/* Upcoming Schedule */}
            <div className="mt-6">

                <h2 className="font-semibold text-base">
                    Upcoming Schedule
                </h2>

                {/* Blue card */}
                <div className="mt-3 p-4 bg-blue-500 min-h-32 rounded-2xl text-white">

                    {/* Doctor details and phone */}
                    <div className="flex items-center">

                        <img
                            src="https://th.bing.com/th/id/OIP.rAJyVncaFccmEr9AaI9GRQHaHa?w=167&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3"
                            alt="profile"
                            className="w-11 h-11 rounded-full object-cover"
                        />

                        <div className="flex flex-col ml-2 items-start gap-0">
                            <span className="font-semibold text-sm">
                                Elizabeth Henry
                            </span>

                            <span className="text-sm text-blue-100">
                                Nixon care hospital
                            </span>
                        </div>

                        {/* Phone icon */}
                        <div className="ml-auto bg-white rounded-full p-3">
                            <Phone size={21} className="text-blue-500" />
                        </div>

                    </div>

                    {/* Date and time */}
                    <div className="flex items-center gap-5 mt-8 text-xs text-blue-100">

                        <div className="flex items-center gap-1">
                            <CalendarDays size={14} />
                            <span>November 30 2024</span>
                        </div>

                        <div className="flex items-center gap-1">
                            <Clock size={14} />
                            <span>10:00 to 13:00</span>
                        </div>

                    </div>

                </div>
            </div>

        </section>
    );
}
