import { AnimatePresence, motion } from "framer-motion";

interface ResponsiveMenuProps {
  open: boolean;
}

const ResponsiveMenu = ({ open }: ResponsiveMenuProps) => {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute top-20 left-0 w-full h-screen z-20"
        >
          <div className="text-xl font-bold bg-linear-to-r/srgb from-indigo-500 to-teal-400 text-white py-10 w-[95%] m-auto mt-5 rounded-3xl  xl:hidden lg:hidden ">
            <ul className="flex flex-col justify-center items-center gap-10">
              <li>Home</li>
              <li>About</li>
              <li>Service</li>
              <li>Cerrar Seccion</li>
            </ul>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ResponsiveMenu;
