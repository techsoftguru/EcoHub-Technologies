import { motion } from 'framer-motion';
export default function Documentation() {
  return (
    <div className="min-h-screen pt-20 py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl font-bold text-gray-900 mb-8">Documentation</h1>
          <div className="prose max-w-none">
            <p className="text-gray-600">This page is under construction. Please check back later.</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
