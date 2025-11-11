
const Portfolio = () => {
    return (
        <div className="flex flex-col gap-10 bg-black p-6 md:p-10 w-full items-center">

            <h6 className='text-white text-5xl font-bold'>PORT<span className='text-primary'>FOLIO</span></h6>
            <div className="flex flex-col md:flex-row gap-6 justify-center flex-wrap">
                <div className="relative overflow-hidden rounded-lg group w-full md:w-[30%]">
                    <img
                        src="assets/gallery1.png"
                        alt=""
                        className="w-full h-full object-cover rounded-lg transition-transform duration-700 ease-in-out group-hover:scale-110 group-hover:rotate-1"
                    />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                        <h3 className="text-white text-xl font-semibold tracking-wide">Strength Training</h3>
                    </div>
                </div>

                <div className="relative overflow-hidden rounded-lg group w-full md:w-[30%]">
                    <img
                        src="assets/gallery2.png"
                        alt=""
                        className="w-full h-full object-cover rounded-lg transition-transform duration-700 ease-in-out group-hover:scale-110 group-hover:-rotate-1"
                    />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                        <h3 className="text-white text-xl font-semibold tracking-wide">Fitness Goals</h3>
                    </div>
                </div>

                <div className="relative overflow-hidden rounded-lg group w-full md:w-[30%]">
                    <img
                        src="assets/gallery3.png"
                        alt=""
                        className="w-full h-full object-cover rounded-lg transition-transform duration-700 ease-in-out group-hover:scale-110 group-hover:rotate-2"
                    />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                        <h3 className="text-white text-xl font-semibold tracking-wide">Cardio Energy</h3>
                    </div>
                </div>
            </div>

            {/* Row 2 */}
            <div className="flex flex-col md:flex-row gap-6 justify-center flex-wrap">
                <div className="relative overflow-hidden rounded-lg group w-full md:w-[45%]">
                    <img
                        src="assets/gallery4.png"
                        alt=""
                        className="w-full h-full object-cover rounded-lg transition-transform duration-700 ease-in-out group-hover:scale-110 group-hover:-rotate-2"
                    />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                        <h3 className="text-white text-xl font-semibold tracking-wide">Teamwork</h3>
                    </div>
                </div>

                <div className="relative overflow-hidden rounded-lg group w-full md:w-[45%]">
                    <img
                        src="assets/gallery5.png"
                        alt=""
                        className="w-full h-full object-cover rounded-lg transition-transform duration-700 ease-in-out group-hover:scale-110 group-hover:rotate-1"
                    />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                        <h3 className="text-white text-xl font-semibold tracking-wide">Dedication</h3>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Portfolio
