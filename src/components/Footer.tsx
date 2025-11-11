import { FaFacebookF, FaTwitter, FaYoutube, FaInstagram, FaEnvelope } from "react-icons/fa";

const Footer = () => {
    return (
        <footer className="bg-black text-gray-300 px-10 md:px-20 py-14">
            <div className="flex flex-col md:flex-row justify-between gap-10 border-b border-gray-700 pb-10">

                <div className="flex-1 space-y-5">
                    <div className="text-2xl md:text-3xl font-bold text-primary">
                        TAINING <span className="text-white">STUDIO</span>
                    </div>
                    <p className="text-sm leading-relaxed text-gray-400">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
                        tempor incididunt ut labore dolore magna aliqua endisse ultrices gravida lorem.
                    </p>

                    <div className="flex gap-5 text-xl mt-4">
                        <a href="#" className="hover:text-primary transition"><FaFacebookF /></a>
                        <a href="#" className="hover:text-primary transition"><FaTwitter /></a>
                        <a href="#" className="hover:text-primary transition"><FaYoutube /></a>
                        <a href="#" className="hover:text-primary transition"><FaInstagram /></a>
                        <a href="#" className="hover:text-primary transition"><FaEnvelope /></a>
                    </div>
                </div>

                <div className="flex-1">
                    <h4 className="text-white text-xl font-bold mb-5">Useful Links</h4>
                    <ul className="space-y-3">
                        <li><a href="#" className="hover:text-primary transition">About</a></li>
                        <li><a href="#" className="hover:text-primary transition">Blog</a></li>
                        <li><a href="#" className="hover:text-primary transition">Classes</a></li>
                        <li><a href="#" className="hover:text-primary transition">Contact</a></li>
                    </ul>
                </div>

                <div className="flex-1">
                    <h4 className="text-white text-xl font-bold mb-5">Support</h4>
                    <ul className="space-y-3">
                        <li><a href="#" className="hover:text-primary transition">Login</a></li>
                        <li><a href="#" className="hover:text-primary transition">My Account</a></li>
                        <li><a href="#" className="hover:text-primary transition">Subscribe</a></li>
                        <li><a href="#" className="hover:text-primary transition">Contact</a></li>
                    </ul>
                </div>
                <div className="flex-1">
                    <h4 className="text-white text-xl font-bold mb-5">Tips & Guides</h4>
                    <div className="space-y-5">
                        <div>
                            <p className="text-white hover:text-primary transition">
                                Physical fitness may help prevent depression, anxiety
                            </p>
                        </div>
                        <hr className="border-gray-700" />
                        <div>
                            <p className="text-white hover:text-primary transition">
                                Fitness: The best exercise to lose belly fat and tone up
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="pt-8 text-center text-sm text-gray-500">
                Copyright ©2025 All rights reserved
            </div>
        </footer>
    );
};

export default Footer;
