
const Registration = () => {
    return (
        <section className="relative w-full h-[400px] sm:h-[450px] md:h-[500px] lg:h-[600px] overflow-hidden">
            <img
                src="assets/gallery-1.jpg"
                alt="Gym motivation background"
                className="absolute inset-0 w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-black/60"></div>

            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 sm:px-6 md:px-10">
                <h6 className="text-white font-bold tracking-wide text-2xl sm:text-3xl md:text-5xl lg:text-6xl leading-tight">
                    Register now to get more deals
                </h6>
                <h1 className="text-white font-semibold mt-3 sm:mt-4 md:mt-5 text-base sm:text-lg md:text-2xl lg:text-3xl">
                    WHERE HEALTH, BEAUTY AND FITNESS MEET
                </h1>

                <button className="mt-6 sm:mt-7 bg-transparent border-2 border-primary text-white font-semibold py-2 px-6 sm:px-8 md:px-10 rounded-full hover:bg-primary transition-all duration-300">
                    APPOINTMENT
                </button>
            </div>
        </section>
    );
};

export default Registration;
