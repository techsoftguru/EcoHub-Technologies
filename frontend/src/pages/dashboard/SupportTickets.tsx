import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function SupportTickets() {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">SupportTickets</h1>
      <Card>
        <CardHeader>
          <CardTitle>SupportTickets</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600">This page is under construction.</p>
        </CardContent>
      </Card>
    </motion.div>
  );
}
