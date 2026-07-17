import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Users, FileText, RefreshCcw, Sparkles, Target, Shield } from 'lucide-react';
import { FileUpload } from '@/components/FileUpload';
import { StudentList } from '@/components/StudentList';
import { useAppStore } from '@/store/useAppStore';
import type { Student } from '@/types';

const features = [
  {
    icon: Target,
    title: '随机公平',
    description: '采用随机算法，确保每位学生被抽取的概率均等',
  },
  {
    icon: RefreshCcw,
    title: '智能去重',
    description: '自动跳过已抽取学生，避免重复抽取',
  },
  {
    icon: Shield,
    title: '本地存储',
    description: '数据保存在本地，无需登录，安全隐私',
  },
];

export const ImportPage: React.FC = () => {
  const navigate = useNavigate();
  const { setClassList } = useAppStore();
  const [students, setStudents] = useState<Student[]>([]);
  const [showPreview, setShowPreview] = useState(false);

  const handleUpload = (parsedStudents: Student[]) => {
    setStudents(parsedStudents);
    setShowPreview(true);
  };

  const handleConfirm = () => {
    const classList = {
      id: Date.now().toString(),
      name: '班级名单',
      students: students,
      createdAt: new Date().toISOString(),
    };
    setClassList(classList);
    navigate('/picker');
  };

  const handleBack = () => {
    setShowPreview(false);
    setStudents([]);
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* 背景装饰 */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50" />

      {/* 装饰圆 */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.3 }}
        transition={{ duration: 1.5 }}
        className="absolute -top-40 -left-40 w-96 h-96 bg-primary rounded-full blur-3xl"
      />
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.3 }}
        transition={{ duration: 1.5, delay: 0.3 }}
        className="absolute -bottom-40 -right-40 w-96 h-96 bg-secondary rounded-full blur-3xl"
      />
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.2 }}
        transition={{ duration: 1.5, delay: 0.6 }}
        className="absolute top-1/2 left-1/4 w-64 h-64 bg-pink-400 rounded-full blur-3xl"
      />

      {/* 浮动装饰元素 */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute top-20 right-20 opacity-20"
      >
        <Sparkles size={48} className="text-primary" />
      </motion.div>
      <motion.div
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 3, repeat: Infinity, delay: 1 }}
        className="absolute bottom-32 left-20 opacity-20"
      >
        <Users size={48} className="text-secondary" />
      </motion.div>

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center p-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.5, delay: 0.2, type: 'spring' }}
            className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary to-blue-600 rounded-2xl shadow-xl mb-6"
          >
            <Users size={40} className="text-white" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-5xl font-bold bg-gradient-to-r from-primary via-blue-600 to-indigo-600 bg-clip-text text-transparent mb-4"
          >
            班级随机抽人
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-lg text-gray-600 max-w-md mx-auto"
          >
            上传班级名单文件，快速开始公平的课堂随机抽取
          </motion.p>
        </motion.div>

        {!showPreview ? (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-3xl"
          >
            {/* 文件上传 */}
            <FileUpload onUpload={handleUpload} />

            {/* 功能特色 */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-12 grid grid-cols-3 gap-6"
            >
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 + index * 0.1 }}
                  className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                    <feature.icon size={24} className="text-primary" />
                  </div>
                  <h3 className="font-semibold text-gray-800 mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-500">{feature.description}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* 文件格式说明 */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.3 }}
              className="mt-8 bg-white/40 backdrop-blur-sm rounded-xl p-6"
            >
              <div className="flex items-center gap-2 mb-4">
                <FileText size={20} className="text-primary" />
                <h3 className="font-semibold text-gray-700">文件格式说明</h3>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-lg p-4">
                  <p className="text-sm text-gray-500 mb-2">支持格式：</p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm">.txt</span>
                    <span className="px-3 py-1 bg-green-100 text-green-600 rounded-full text-sm">.xlsx</span>
                    <span className="px-3 py-1 bg-orange-100 text-orange-600 rounded-full text-sm">.docx</span>
                  </div>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <p className="text-sm text-gray-500 mb-2">格式示例：</p>
                  <div className="space-y-1 text-sm text-gray-600">
                    <p>男生张三</p>
                    <p>女 李四</p>
                    <p>男-王五</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-5xl"
          >
            <div className="mb-6">
              <StudentList students={students} />
            </div>

            <div className="flex justify-center gap-4">
              <motion.button
                onClick={handleBack}
                className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                重新上传
              </motion.button>

              <motion.button
                onClick={handleConfirm}
                className="px-8 py-3 bg-gradient-to-r from-primary to-blue-600 text-white rounded-lg font-semibold flex items-center gap-2 hover:shadow-xl transition-all shadow-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                开始抽取
                <ArrowRight size={20} />
              </motion.button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};