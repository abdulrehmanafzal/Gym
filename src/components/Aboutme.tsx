
const Aboutme = () => {
    return (
        <div className="flex flex-col md:flex-row p-8 md:p-14 bg-black items-center justify-center" id="about">

            {/* Image Section */}
            <div className="w-full md:w-1/2 flex justify-center transition-all duration-700 hover:scale-105">
                <img
                    src="assets/about.png"
                    alt="About Me"
                    className="w-full max-w-[500px]  transition-transform duration-500 hover:scale-105"
                />
            </div>

            {/* Text Section */}
            <div className="flex flex-col items-start p-6 md:p-10 w-full md:w-1/2 transition-all duration-700 ease-in-out">
                <h6 className="text-4xl md:text-5xl font-bold text-white mb-4 transition-all duration-500 hover:text-primary">
                    About Me
                </h6>

                <p className="text-base md:text-lg text-gray-300 py-4 leading-relaxed transition-all duration-700">
                    You’ll look at graphs and charts in Task One, how to approach the task and the language needed for a successful answer.
                    You’ll examine Task Two questions and learn how to plan, write and check academic essays.
                    Task One, how to approach the task and the language needed for a successful answer.
                    You’ll examine Task Two questions and learn how to plan, write and check academic essays.
                </p>

                <button
                    className="text-white border border-white px-6 py-2 cursor-pointer font-semibold mt-4 rounded-md 
          transition-all duration-500 hover:border-primary hover:bg-primary hover:text-black"
                >
                    MY COURSES
                </button>
            </div>
        </div>
    );
};

export default Aboutme;
