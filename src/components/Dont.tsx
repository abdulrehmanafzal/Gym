
const Dont = () => {
    return (
        <div className="relative w-full h-[500px] overflow-hidden">
            <img
                src="assets/cta-bg.jpg"
                alt="Gym motivation background"
                className="absolute inset-0 w-full h-full object-cover"
            />


            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
                <h6 className="text-white text-5xl font-bold tracking-wide">
                    DON'T <span className="text-primary">THINK</span>, BEGIN <span className="text-primary">TODAY
                    </span></h6>
                <h1 className="text-white text-lg mt-5 ">
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Laudantium
                    unde, sint molestias repudiandae magni nulla asperiores est.
                    Similique impedit et consequuntur id facere. Vel quasi quam sequi
                    debitis! Necessitatibus, beatae!
                </h1>
            </div>
        </div>
    );
};

export default Dont;
