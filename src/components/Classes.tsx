
const Classes = () => {
    const classData = [
        { img: "assets/class-1.jpg", title: "STRENGTH", subtitle: "WEIGHTLIFTING" },
        { img: "assets/class-2.jpg", title: "CARDIO", subtitle: "INDOOR CYCLING" },
        { img: "assets/class-3.jpg", title: "STRENGTH", subtitle: "KETTLEBELL POWER" },
        { img: "assets/class-4.jpg", title: "CARDIO", subtitle: "BOXING TRAINING" },
        { img: "assets/class-5.jpg", title: "STRENGTH", subtitle: "BODYBUILDING" },
    ];

    return (
        <div className="flex flex-col bg-[#151515] p-6 md:p-10" id="classes">
            {/* Heading Section */}
            <div className="flex flex-col items-center text-center mb-8 py-6">
                <h4 className="text-primary font-bold text-lg md:text-2xl">OUR CLASSES</h4>
                <h6 className="text-white text-2xl md:text-4xl font-bold">
                    WHAT WE CAN OFFER
                </h6>
            </div>

            {/* Classes Section (Flex Layout) */}
            <div className="flex flex-wrap justify-center gap-8">
                {classData.map((item, index) => (
                    <div
                        key={index}
                        className="flex flex-col w-full sm:w-[48%] lg:w-[30%] transition-transform hover:scale-[1.02]"
                    >
                        <div className="relative w-full">
                            <img src={item.img} alt={item.subtitle} className="w-full object-cover" />

                            <div
                                className="relative bg-black text-white p-6 -mt-8  
                  before:content-[''] before:absolute before:top-0 before:left-0 before:w-full before:h-10 
                  before:bg-black before:-skew-y-4 before:origin-top-left
                  after:content-[''] after:absolute after:top-0 after:left-0 after:w-full after:h-[3px] 
                  after:bg-gray-500 after:-skew-y-4 after:origin-top-left"
                            >
                                <div className="relative z-10">
                                    <h1 className="text-sm md:text-md text-primary">{item.title}</h1>
                                    <h1 className="text-lg md:text-xl text-white font-bold">
                                        {item.subtitle}
                                    </h1>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Classes;
