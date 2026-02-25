import { motion } from 'framer-motion';
export default function Blog() {
  return (
    <div className="min-h-screen pt-20 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Blog</h1>
          <p className="text-gray-600">Latest news and insights from Ecohub Technologies.</p>
        </motion.div>
      </div>
    </div>
  );
}
