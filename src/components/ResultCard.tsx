import React from 'react';
import { motion } from 'framer-motion';
import { GenderIcon } from './GenderIcon';
import type { Student } from '@/types';

interface ResultCardProps {
  student: Student;
}

export const ResultCard: React.FC<ResultCardProps> = ({ student }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5, rotateY: -180 }}
      animate={{ opacity: 1, scale: 1, rotateY: 0 }}
      transition={{ duration: 0.6, type: 'spring' }}
      className="bg-white rounded-2xl shadow-2xl p-8 max-w-md mx-auto"
    >
      <motion.div
        initial={{ y: 20 }}
        animate={{ y: 0 }}
        transition={{ delay: 0.3, duration: 0.4 }}
        className="text-center"
      >
        {/* Gender icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
          className="flex justify-center mb-6"
        >
          <div className={`p-6 rounded-full ${
            student.gender === '男' ? 'bg-blue-100' : 'bg-pink-100'
          }`}>
            <GenderIcon gender={student.gender} size={48} />
          </div>
        </motion.div>

        {/* Name */}
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="text-4xl font-bold text-gray-800 mb-4"
        >
          {student.name}
        </motion.h2>

        {/* Gender label */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className={`inline-flex items-center gap-2 px-6 py-2 rounded-full ${
            student.gender === '男'
              ? 'bg-blue-50 text-boy'
              : 'bg-pink-50 text-girl'
          }`}
        >
          <GenderIcon gender={student.gender} size={20} />
          <span className="text-lg font-medium">
            {student.gender === '男' ? '男生' : '女生'}
          </span>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};