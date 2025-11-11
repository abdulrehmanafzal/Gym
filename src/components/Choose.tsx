
const Choose = () => {
    const features = [
        {
            img: "assets/features-first-icon.png",
            title: "Modern equipment",
            desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut dolore facilisis.",
        },
        {
            img: "assets/features-first-icon.png",
            title: "Healthy nutrition plan",
            desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut dolore facilisis.",
        },
        {
            img: "assets/features-first-icon.png",
            title: "Professional training plan",
            desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut dolore facilisis.",
        },
        {
            img: "assets/features-first-icon.png",
            title: "Unique to your needs",
            desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut dolore facilisis.",
        },
    ];

    return (
        <div className="flex flex-col bg-black px-6 py-12 md:px-12 lg:px-20">
            {/* Heading Section */}
            <div className="flex flex-col text-center mb-10">
                <p className="text-primary text-lg md:text-2xl font-bold">
                    WHY CHOOSE US?
                </p>
                <h4 className="text-2xl md:text-4xl font-bold text-white mt-2">
                    PUSH YOUR LIMITS FORWARD
                </h4>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                {features.map((item, index) => (
                    <div
                        key={index}
                        className="flex flex-col gap-4 items-center text-center bg-[#111] p-6 rounded-xl hover:scale-105 transition-transform duration-500"
                    >
                        <img
                            src={item.img}
                            className="w-20 h-20 object-contain"
                            alt={item.title}
                        />
                        <h1 className="text-white font-bold text-lg md:text-xl">
                            {item.title}
                        </h1>
                        <p className="text-gray-300 text-sm md:text-base">{item.desc}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Choose;
