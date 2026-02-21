

// const About = () => {
//   return <>

//     <div>About</div>

    

//     </>
  
// }

// export default About



 



import { PiHouseLineBold } from "react-icons/pi";
import { TbHomeDollar } from "react-icons/tb";
import { FaPeopleArrows } from "react-icons/fa";
import { motion } from "framer-motion";

function About() {
  return (
    <div className="container mx-auto px-6 pl-30 m-[100px] text-slate-900 dark:text-slate-100">

      {/* HOW IT WORKS */}
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        className="text-2xl font-semibold text-center py-12"
      >
        How it works? Find a perfect home
      </motion.h1>

      <div className="flex flex-col md:flex-row items-center gap-12 m-[80px]">

        {/* Left content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <motion.div whileHover={{ scale: 1.05 }}>
            <PiHouseLineBold className="text-3xl mb-2" />
            <h2 className="text-xl font-semibold">Find Real Estate</h2>
            <p className="text-slate-600 dark:text-slate-400">Browse through our extensive listings of properties to find your dream home.</p>
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }}>
            <FaPeopleArrows className="text-3xl mb-2" />
            <h2 className="text-xl font-semibold">Meet Realtor</h2>
            <p className="text-slate-600 dark:text-slate-400">Connect with a real estate professional who can guide you through the process.</p>
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }}>
            <TbHomeDollar className="text-3xl mb-2" />
            <h2 className="text-xl font-semibold">Take The Keys</h2>
            <p className="text-slate-600 dark:text-slate-400">Finalize your purchase and take possession of your new home.</p>
          </motion.div>
        </motion.div>

        {/* Right image */}
        <motion.img
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="w-[350px] h-[350px] rounded-2xl object-cover"
          src="https://i.pinimg.com/736x/08/3b/be/083bbe4001f4508304594223cfe4e1f4.jpg"
          alt=""
        />
      </div>

      {/* WHY WORK WITH US */}
      <div className="flex flex-col md:flex-row items-center gap-12 pt-20">

        <motion.img
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="w-[350px] h-[350px] rounded-2xl object-cover"
          src="https://i.pinimg.com/736x/08/3b/be/083bbe4001f4508304594223cfe4e1f4.jpg"
          alt=""
        />

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="pb-30"
        >
          <h1 className="text-2xl font-semibold py-6">
            Why You Should Work with Us
          </h1>

          <p className="mb-6 text-slate-600 dark:text-slate-400">
            Our team of experienced professionals ensures a smooth and successful home buying experience.
            We prioritize your needs and work diligently to find the perfect property for you.
          </p>

          <div className="flex gap-8">
            <motion.div whileHover={{ scale: 1.05 }}>
              <span className="font-semibold">Buy or Rent Homes</span>
              <p className="text-slate-600 dark:text-slate-400">
                We sell your home at the best market price and very quickly as well
              </p>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }}>
              <span className="font-semibold">Trusted by Thousands</span>
              <p className="text-slate-600 dark:text-slate-400">
                We offer you free consultancy to get a loan for your new home
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default About;

