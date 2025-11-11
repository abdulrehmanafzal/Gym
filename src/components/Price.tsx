
const Price = () => {
    return (
        <div className="flex flex-col bg-[#151515] p-6 md:p-10" id='price'>
            {/* Heading Section */}
            <div className="flex flex-col items-center text-center mb-8 py-6">
                <h4 className="text-primary font-bold text-lg md:text-2xl">OUR PLAN</h4>
                <h6 className="text-white text-2xl md:text-4xl font-bold">
                    CHOOSE YOUR PRICING PLAN
                </h6>
            </div>

            {/* Pricing Cards */}
            <div className="flex flex-wrap justify-center gap-8">
                <div className="group perspective:[1000px] w-full sm:w-[80%] md:w-[45%] lg:w-[30%]">
                    <div
                        className="relative h-[450px] w-full transition-transform duration-700 transform-3d group-hover:transform-[rotateY(180deg)]"
                    >
                        {/* FRONT SIDE */}
                        <div
                            className="absolute inset-0 flex flex-col gap-5 px-10 py-10 text-center border border-gray-700
      bg-transparent transition-all duration-500 cursor-pointer backface-hidden"
                        >
                            <h6 className="text-white text-2xl font-semibold md:text-3xl">
                                Class drop-in
                            </h6>
                            <h6 className="text-primary font-bold text-6xl">$ 50.0</h6>

                            <ul className="flex flex-col text-gray-300 gap-3">
                                <li>Free riding</li>
                                <li>Unlimited equipments</li>
                                <li>Personal trainer</li>
                                <li>Weight losing classes</li>
                                <li>Month to mouth</li>
                                <li>No time restriction</li>
                            </ul>
                        </div>

                        {/* BACK SIDE */}
                        <div
                            className="absolute inset-0 flex flex-col items-center justify-center gap-5 text-center border border-gray-700
      transform-[rotateY(180deg)] backface-hidden
      bg-white/20 backdrop-blur-md text-white"
                        >
                            <h6 className="text-3xl font-semibold drop-shadow-lg">Ready to Join?</h6>
                            <p className="max-w-[250px] text-sm text-gray-100">
                                Enroll today and start your transformation journey.
                            </p>
                            <button
                                className="bg-primary px-5 py-2 rounded-md text-white text-lg cursor-pointer 
        hover:bg-[#232323] transition-all duration-300"
                            >
                                Enroll Now
                            </button>
                        </div>
                    </div>
                </div>



                {/* Card 2 */}
                <div className="group perspective:[1000px] w-full sm:w-[80%] md:w-[45%] lg:w-[30%]">
                    <div
                        className="relative h-[450px] w-full transition-transform duration-700 transform-3d group-hover:transform-[rotateY(180deg)]"
                    >
                        {/* FRONT SIDE */}
                        <div
                            className="absolute inset-0 flex flex-col gap-5 px-10 py-10 text-center border border-gray-700
      bg-transparent transition-all duration-500 cursor-pointer backface-hidden"
                        >
                            <h6 className="text-white text-2xl font-semibold md:text-3xl">
                                12 Month Unlimited
                            </h6>
                            <h6 className="text-primary font-bold text-6xl">$ 99.9</h6>

                            <ul className="flex flex-col text-gray-300 gap-3">
                                <li>Free riding</li>
                                <li>Unlimited equipments</li>
                                <li>Personal trainer</li>
                                <li>Weight losing classes</li>
                                <li>Month to mouth</li>
                                <li>No time restriction</li>
                            </ul>
                        </div>

                        {/* BACK SIDE */}
                        <div
                            className="absolute inset-0 flex flex-col items-center justify-center gap-5 text-center border border-gray-700
      transform-[rotateY(180deg)] backface-hidden
      bg-white/20 backdrop-blur-md text-white"
                        >
                            <h6 className="text-3xl font-semibold drop-shadow-lg">
                                Go Unlimited
                            </h6>
                            <p className="max-w-[250px] text-sm text-gray-100">
                                Enjoy unlimited access to all classes and trainers for 12 months!
                            </p>
                            <button
                                className="bg-primary px-5 py-2 rounded-md text-white text-lg cursor-pointer 
        hover:bg-[#232323] transition-all duration-300"
                            >
                                Enroll Now
                            </button>
                        </div>
                    </div>
                </div>


                {/* Card 3 */}
                <div className="group perspective:[1000px] w-full sm:w-[80%] md:w-[45%] lg:w-[30%]">
                    <div
                        className="relative h-[450px] w-full transition-transform duration-700 transform-3d group-hover:transform-[rotateY(180deg)]"
                    >
                        {/* FRONT SIDE */}
                        <div
                            className="absolute inset-0 flex flex-col gap-5 px-10 py-10 text-center border border-gray-700
      bg-transparent transition-all duration-500 cursor-pointer backface-hidden"
                        >
                            <h6 className="text-white text-2xl font-semibold md:text-3xl">
                                6 Month Unlimited
                            </h6>
                            <h6 className="text-primary font-bold text-6xl">$ 80.0</h6>

                            <ul className="flex flex-col text-gray-300 gap-3">
                                <li>Free riding</li>
                                <li>Unlimited equipments</li>
                                <li>Personal trainer</li>
                                <li>Weight losing classes</li>
                                <li>Month to mouth</li>
                                <li>No time restriction</li>
                            </ul>
                        </div>

                        {/* BACK SIDE */}
                        <div
                            className="absolute inset-0 flex flex-col items-center justify-center gap-5 text-center border border-gray-700
      transform-[rotateY(180deg)] backface-hidden
      bg-white/20 backdrop-blur-md text-white"
                        >
                            <h6 className="text-3xl font-semibold drop-shadow-lg">
                                Go Pro for 6 Months
                            </h6>
                            <p className="max-w-[250px] text-sm text-gray-100">
                                Get half-year unlimited gym access and personal guidance.
                            </p>
                            <button
                                className="bg-primary px-5 py-2 rounded-md text-white text-lg cursor-pointer 
        hover:bg-[#232323] transition-all duration-300"
                            >
                                Enroll Now
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Price;
