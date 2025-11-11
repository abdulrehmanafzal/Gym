
const Banner = () => {
    return (
        <section className="relative w-full h-screen">
            <video
                src="/assets/gym-video.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
            ></video>

            {/* Overlay & Content */}
            <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center text-center text-white px-4">
                <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                    TRAIN HARD, STAY{" "}
                    <span className="text-primary block sm:inline">STRONG</span>
                </h1>
                <p className="mt-4 text-lg sm:text-2xl md:text-3xl font-semibold">
                    WORK HARDER, GET{" "}
                    <span className="text-primary block sm:inline">STRONGER</span>
                </p>
            </div>
        </section>
    );
};

export default Banner;
