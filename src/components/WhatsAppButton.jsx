import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { whatsappUrl } from '../data';

export default function WhatsAppButton() {
  return (
    <motion.a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.6, type: 'spring', stiffness: 260, damping: 18 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="group fixed bottom-5 right-5 z-[70] flex items-center gap-3 rounded-full bg-[#25D366] p-4 text-ink shadow-lg sm:bottom-7 sm:right-7"
    >
      <span aria-hidden className="ping-soft absolute inset-0 rounded-full bg-[#25D366]" />
      <MessageCircle className="relative h-6 w-6" />
      <span className="relative hidden max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-all duration-300 group-hover:max-w-[10rem] sm:block">
        Chat on WhatsApp
      </span>
    </motion.a>
  );
}
