import { useState } from "react";

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className="absolute top-0 left-0 w-full z-50 bg-transparent transition-all duration-500">
            <div className="flex items-center justify-between py-5 px-6 md:px-12 lg:px-20">
                {/* Logo */}
                <div className="text-2xl md:text-3xl font-bold text-primary">
                    TAINING <span className="text-white">STUDIO</span>
                </div>

                {/* Desktop Menu */}
                <div className="hidden md:flex flex-row gap-10 items-center">
                    <ul className="flex flex-row gap-6 font-bold text-white">
                        <li className="cursor-pointer hover:text-primary"><a href="/">HOME</a></li>
                        <li className="cursor-pointer hover:text-primary"><a href="#about">ABOUT</a></li>
                        <li className="cursor-pointer hover:text-primary"><a href="#classes">CLASSES</a></li>
                        <li className="cursor-pointer hover:text-primary"><a href="#price">PRICE PLAN</a></li>
                        <li className="cursor-pointer hover:text-primary">CONTACT</li>
                    </ul>
                    <button className="cursor-pointer font-bold bg-primary rounded-full text-white px-6 py-2 hover:text-black">
                        Signup
                    </button>
                </div>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="md:hidden text-white text-3xl focus:outline-none"
                >
                    ☰
                </button>
            </div>

            {/* Mobile Dropdown Menu */}
            {menuOpen && (
                <div className="md:hidden bg-black/90 py-4 flex flex-col items-center gap-4">
                    <ul className="flex flex-col gap-3 font-bold text-white text-center">
                        <li className="cursor-pointer hover:text-primary">HOME</li>
                        <li className="cursor-pointer hover:text-primary">
                            <a href="#about">ABOUT</a>
                        </li>                        <li className="cursor-pointer hover:text-primary">CLASSES</li>
                        <li className="cursor-pointer hover:text-primary">SCHEDULES</li>
                        <li className="cursor-pointer hover:text-primary">CONTACT</li>
                    </ul>
                    <button className="cursor-pointer font-bold bg-primary rounded-full text-white px-6 py-2 hover:text-black">
                        Signup
                    </button>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
