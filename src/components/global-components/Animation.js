
import { motion } from "framer-motion";
export default function Animation({ children, delay = 0, duration = 0.6, x = 0, y = 30, scale = 1, className = "", amount = 0.15 }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, x, y, scale }} whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }} viewport={{ once: false, amount }} transition={{ duration, delay, ease: "easeOut" }}>
      {children}
    </motion.div>
  );
}