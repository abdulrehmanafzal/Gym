
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";


const Team = () => {
    const teamMembers = [
        { img: "assets/team-1.jpg", name: "John Carter" },
        { img: "assets/team-2.jpg", name: "Emily Stone" },
        { img: "assets/team-3.jpg", name: "Michael Lee" },
        { img: "assets/team-4.jpg", name: "Sophia Turner" },
        { img: "assets/team-5.jpg", name: "David Smith" },
        { img: "assets/team-6.jpg", name: "Olivia Brown" },
    ];

    return (
        <div className="flex flex-col bg-black p-6 md:p-10">
            {/* Heading */}
            <div className="flex flex-col items-center text-center mb-8 py-6">
                <h4 className="text-primary font-bold text-xl md:text-2xl">OUR TEAM</h4>
                <h6 className="text-white text-3xl md:text-4xl font-bold">
                    TRAIN WITH EXPERTS
                </h6>
            </div>

            {/* Swiper Slider */}
            <Swiper
                modules={[Autoplay]}
                spaceBetween={20}
                slidesPerView={1}
                breakpoints={{
                    640: { slidesPerView: 2 },
                    1024: { slidesPerView: 3 },
                }}
                autoplay={{
                    delay: 5000,
                    disableOnInteraction: false,
                }}
                loop={true}
                className="w-full max-w-7xl mx-auto"
            >
                {teamMembers.map((member, index) => (
                    <SwiperSlide key={index}>
                        <div className="relative group overflow-hidden rounded-xl">
                            <img
                                src={member.img}
                                alt={member.name}
                                className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-105"
                            />

                            {/* Slide-up Card */}
                            <div
                                className="
                                        absolute bottom-[-100px] left-0 w-full 
                                        bg-primary text-white text-center py-4 
                                        transition-all duration-500 group-hover:bottom-0
                "
                            >
                                <h4 className="font-bold text-lg">{member.name}</h4>
                                <p className="text-sm opacity-90">Personal Trainer</p>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};

export default Team;
