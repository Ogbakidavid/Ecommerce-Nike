import HeroBg from "../../assets/home-bg.avif";
import { motion, AnimatePresence } from "framer-motion";

export const Hero = ({ home, currentSlide }) => {
    const item = home[currentSlide];

    return (
        <section className="text-white space-x-10 mt-15">
            <div
            className="w-full h-screen object-center bg-cover pt-6 flex justify-center"
            style={{
                backgroundImage: `url(${HeroBg})`,
                clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 85%)",
                overflow: "hidden",
            }}
            >
                <div className="flex flex-col justify-center">
                    <AnimatePresence mode="wait">
                        <motion.div
                        key={item.title}
                        initial={{ x: -300, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: 300, opacity: 0 }}
                        transition={{ duration: 0.5 }}
                        className="flex relative px-10 pt-2"
                        >
                            <div
                            className="rounded-full  items-center justify-center w-[700px] h-700px mb-6 flex "
                            style={{ backgroundColor: item.bgColor }}
                            >
                                <img src={item.img} alt={item.title} />
                            </div>
                            <h2 
                            className="uppercase text-[60px] font-bold max-w-[370px] text-center leading-none
                            absolute top-[20%] right-[-15%] "
                            >
                                {item.title}
                            </h2>
                            <p
                            className="uppercase absolute top-[10%] left-[-16%] text-[55px] border-1 px-6 text-[#369e62]
                            border-[#808080] text-center tracking-widest font-display"
                            style={{ color: item.priceColor }}
                            >
                                ${item.price}
                            </p>
                            <button
                            className="absolute top-[50%] right-[-10%] bg-black px-1 text-[30px]
                            font-bold border-3 border-[#d3d3d3] tracking-wide"
                            >
                                {item.product}
                            </button>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
};

export default Hero
