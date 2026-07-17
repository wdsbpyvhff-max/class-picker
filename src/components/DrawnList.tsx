import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import { GenderIcon } from './GenderIcon';
import type { Student } from '@/types';

interface DrawnListProps {
  students: Student[];
}

export const DrawnList: React.FC<DrawnListProps> = ({ students }) => {
  if (students.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6">
        <p className="text-center text-gray-400">暂无抽取记录</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-lg font-semibold text-gray-700 mb-4 flex items-center gap-2">
        <CheckCircle className="text-green-500" />
        已抽取名单 ({students.length})
      </h3>

      <div className="space-y-2 max-h-64 overflow-y-auto">
        <AnimatePresence>
          {students.map((student, index) => (
            <motion.div
              key={student.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
            >
              <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-secondary/20 rounded-full text-sm font-semibold text-secondary">
                {index + 1}
              </span>
              <GenderIcon gender={student.gender} size={18} />
              <span className="font-medium text-gray-800">{student.name}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};