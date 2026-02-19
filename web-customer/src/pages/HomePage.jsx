import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const images = [
  "/NewNasir.webp",
  "/Recovery_Van.webp",
  "/third_img.webp"
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const HomePage = () => {
  const [index, setIndex] = useState(0);

  const [user, setUser] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 4000); // Change image every 4 seconds

    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-[calc(100vh-64px)] flex flex-col justify-center relative overflow-hidden">
      {/* Mobile Background Carousel */}
      <div className="absolute inset-0 z-0 lg:hidden">
        <AnimatePresence mode="wait">
          <motion.img
            key={index}
            src={images[index]}
            alt={`Background Slide ${index + 1}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="w-full h-full object-cover"
          />
        </AnimatePresence>
        {/* Subtle gradient overlay for text readability without hiding the image */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10 px-4 sm:px-6 lg:px-8 py-12">
        {/* Left Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6 text-center lg:text-left"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md lg:bg-blue-100/80 text-white lg:text-blue-700 text-sm font-medium border border-white/20 lg:border-blue-200 mx-auto lg:mx-0 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            #1 Towing Service Portal
          </motion.div>
          
          <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white lg:text-gray-900 leading-[1.1] drop-shadow-md lg:drop-shadow-none">
            Reliable Roadside <br />
            <span className="text-blue-300 lg:text-transparent lg:bg-clip-text lg:bg-gradient-to-r lg:from-blue-600 lg:to-blue-400">
              Assistance
            </span>
          </motion.h1>
          
          <motion.p variants={itemVariants} className="text-lg text-gray-100 lg:text-gray-700 font-medium leading-relaxed max-w-xl mx-auto lg:mx-0 drop-shadow">
            Stuck on the road? <span className="font-bold text-white lg:text-gray-900">TAREEQK PORTAL</span> connects you with the fastest recovery services at guaranteed prices. No hassle, just help.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 pt-4 justify-center lg:justify-start">
            <Link
              to="/CreateRequest"
              className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white text-lg font-semibold px-8 py-3.5 rounded-xl shadow-lg hover:bg-blue-700 hover:-translate-y-1 transition-all duration-300 w-full sm:w-auto border border-transparent"
            >
              Request Service <ArrowRight className="w-5 h-5" />
            </Link>
            {!user && (
              <Link
                to="/login"
                className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-md lg:bg-white text-white lg:text-gray-700 text-lg font-semibold px-8 py-3.5 rounded-xl border border-white/30 lg:border-gray-200 hover:bg-white/20 lg:hover:bg-gray-50 transition-all duration-300 w-full sm:w-auto"
              >
                Login to Account
              </Link>
            )}
          </motion.div>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 sm:gap-6 pt-6 text-sm font-medium text-gray-200 lg:text-gray-600">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-400 lg:text-green-500" /> Fast Response
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-400 lg:text-green-500" /> Best Rates
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-400 lg:text-green-500" /> 24/7 Support
            </div>
          </motion.div>
        </motion.div>

        {/* Right Image/Carousel (Desktop) */}
        <div className="relative hidden lg:block h-[500px] w-full flex items-center justify-center">
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-100 rounded-full blur-3xl opacity-50 -z-10"></div>
          
           <AnimatePresence mode="wait">
            <motion.img
              key={index}
              src={images[index]}
              alt={`Slide ${index + 1}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="w-full h-auto max-h-[500px] object-contain drop-shadow-2xl"
            />
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
