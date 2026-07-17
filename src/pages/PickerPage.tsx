import React, { useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, Upload, Users, Shuffle, CheckCircle } from 'lucide-react';
import { DrawButton } from '@/components/DrawButton';
import { GenderIcon } from '@/components/GenderIcon';
import { useAppStore } from '@/store/useAppStore';
import { drawRandomStudent } from '@/utils/random';

export const PickerPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    classList,
    drawnStudents,
    currentStudent,
    isDrawing,
    addDrawnStudent,
    setCurrentStudent,
    setIsDrawing,
    resetDrawn,
    resetAll,
  } = useAppStore();

  const [rollingName, setRollingName] = React.useState('');
  const [rollingGender, setRollingGender] = React.useState<'男' | '女'>('男');
  const [isRolling, setIsRolling] = React.useState(false);
  const [showResult, setShowResult] = React.useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleDraw = useCallback(() => {
    if (!classList || isDrawing || isRolling) return;

    const availableStudents = classList.students.filter(s => !s.drawn);
    if (availableStudents.length === 0) return;

    const targetStudent = drawRandomStudent(classList.students);
    if (!targetStudent) return;

    setIsDrawing(true);
    setIsRolling(true);
    setShowResult(false);
    setCurrentStudent(null);

    let step = 0;
    const totalSteps = 25;
    const names: string[] = [];
    const genders: ('男' | '女')[] = [];

    for (let i = 0; i < totalSteps; i++) {
      const randomIdx = Math.floor(Math.random() * availableStudents.length);
      names.push(availableStudents[randomIdx].name);
      genders.push(availableStudents[randomIdx].gender);
    }
    names[totalSteps - 1] = targetStudent.name;
    genders[totalSteps - 1] = targetStudent.gender;

    const delays: number[] = [];
    for (let i = 0; i < totalSteps; i++) {
      const progress = i / totalSteps;
      const delay = 30 + Math.pow(progress, 3) * 600;
      delays.push(delay);
    }

    const runStep = () => {
      if (step >= totalSteps) {
        setRollingName(targetStudent.name);
        setRollingGender(targetStudent.gender);
        setIsRolling(false);
        setShowResult(true);
        setCurrentStudent(targetStudent);
        addDrawnStudent(targetStudent);
        setIsDrawing(false);
        return;
      }

      setRollingName(names[step]);
      setRollingGender(genders[step]);
      step++;

      timerRef.current = setTimeout(runStep, delays[step - 1]);
    };

    runStep();
  }, [classList, isDrawing, isRolling, setCurrentStudent, addDrawnStudent, setIsDrawing]);

  React.useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleReset = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    resetDrawn();
    setCurrentStudent(null);
    setRollingName('');
    setShowResult(false);
    setIsRolling(false);
  };

  const handleNewList = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    resetAll();
    navigate('/');
  };

  if (!classList) {
    navigate('/');
    return null;
  }

  const availableCount = classList.students.filter(s => !s.drawn).length;
  const isAllDrawn = availableCount === 0;

  return (
    <div className="min-h-screen flex flex-col p-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-6"
      >
        <div className="flex items-center gap-3">
          <Users size={32} className="text-primary" />
          <div>
            <h1 className="text-2xl font-bold text-gray-800">{classList.name}</h1>
            <p className="text-sm text-gray-500">
              剩余 {availableCount} 人 / 共 {classList.students.length} 人
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          <motion.button
            onClick={handleReset}
            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <RotateCcw size={18} />
            重置
          </motion.button>

          <motion.button
            onClick={handleNewList}
            className="px-4 py-2 bg-primary text-white rounded-lg font-medium hover:bg-blue-600 transition-colors flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Upload size={18} />
            更换名单
          </motion.button>
        </div>
      </motion.div>

      {/* Main content */}
      <div className="flex-1 flex flex-col items-center justify-center gap-12">

        {/* 上方中央：抽取结果卡片 */}
        <div className="relative">
          <AnimatePresence mode="wait">
            {isRolling ? (
              <motion.div
                key="rolling"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.15 }}
                className={`
                  w-[520px] h-80 rounded-3xl flex flex-col items-center justify-center gap-5
                  shadow-2xl border-4
                  ${rollingGender === '男'
                    ? 'bg-gradient-to-br from-blue-50 to-blue-100 border-boy/30'
                    : 'bg-gradient-to-br from-pink-50 to-pink-100 border-girl/30'
                  }
                `}
              >
                <motion.div
                  key={rollingName}
                  initial={{ y: -20, opacity: 0.5 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.05 }}
                  className={`
                    text-8xl font-bold
                    ${rollingGender === '男' ? 'text-boy' : 'text-girl'}
                  `}
                >
                  {rollingName}
                </motion.div>

                <div className={`
                  px-6 py-2 rounded-full text-lg font-medium
                  ${rollingGender === '男'
                    ? 'bg-boy/10 text-boy'
                    : 'bg-girl/10 text-girl'
                  }
                `}>
                  {rollingGender === '男' ? '男生' : '女生'}
                </div>

                <div className="flex items-center gap-2 text-gray-400">
                  <Shuffle size={16} className="animate-spin" />
                  <span className="text-sm">抽取中...</span>
                </div>
              </motion.div>
            ) : showResult && currentStudent ? (
              <motion.div
                key="result"
                initial={{ scale: 0.5, opacity: 0, rotateY: -180 }}
                animate={{ scale: 1, opacity: 1, rotateY: 0 }}
                transition={{ duration: 0.6, type: 'spring', stiffness: 200 }}
                className={`
                  w-[520px] h-80 rounded-3xl flex flex-col items-center justify-center gap-5
                  shadow-2xl border-4
                  ${currentStudent.gender === '男'
                    ? 'bg-gradient-to-br from-blue-50 to-blue-100 border-boy/50'
                    : 'bg-gradient-to-br from-pink-50 to-pink-100 border-girl/50'
                  }
                `}
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3, type: 'spring' }}
                  className="absolute -top-3 left-1/2 -translate-x-1/2 px-5 py-1.5 bg-secondary text-white rounded-full text-sm font-bold shadow-lg"
                >
                  就是TA！
                </motion.div>

                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className={`
                    text-9xl font-bold
                    ${currentStudent.gender === '男' ? 'text-boy' : 'text-girl'}
                  `}
                >
                  {currentStudent.name}
                </motion.div>

                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className={`
                    px-10 py-3 rounded-full text-xl font-bold
                    ${currentStudent.gender === '男'
                      ? 'bg-boy text-white'
                      : 'bg-girl text-white'
                    }
                  `}
                >
                  {currentStudent.gender === '男' ? '男生' : '女生'}
                </motion.div>
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="w-[520px] h-80 rounded-3xl bg-white/50 border-4 border-dashed border-gray-300 flex flex-col items-center justify-center gap-4"
              >
                <Shuffle size={64} className="text-gray-300" />
                <p className="text-xl text-gray-400">点击下方按钮开始抽取</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* 下方横向：左侧按钮 + 右侧已抽取名单 */}
        {!isAllDrawn ? (
          <div className="flex items-start justify-center gap-10 w-full max-w-6xl">
            {/* 左侧：抽取按钮 */}
            <div className="flex-shrink-0">
              <DrawButton
                onClick={handleDraw}
                disabled={isAllDrawn}
                isDrawing={isRolling}
              />
            </div>

            {/* 右侧：已抽取名单 */}
            {drawnStudents.length > 0 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex-1 max-w-2xl"
              >
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-700 mb-4 flex items-center gap-2">
                    <CheckCircle className="text-green-500" />
                    已抽取名单 ({drawnStudents.length})
                  </h3>

                  <div className="flex flex-wrap gap-3">
                    <AnimatePresence>
                      {drawnStudents.map((student, index) => (
                        <motion.div
                          key={student.id}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.3, delay: index * 0.03 }}
                          className={`
                            flex items-center gap-2 px-4 py-2.5 rounded-xl
                            ${student.gender === '男'
                              ? 'bg-blue-50 border border-boy/20'
                              : 'bg-pink-50 border border-girl/20'
                            }
                          `}
                        >
                          <span className="flex-shrink-0 w-7 h-7 flex items-center justify-center bg-secondary/20 rounded-full text-sm font-bold text-secondary">
                            {index + 1}
                          </span>
                          <GenderIcon gender={student.gender} size={16} />
                          <span className="font-semibold text-gray-800">{student.name}</span>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <div className="w-64 h-64 rounded-full bg-gray-100 flex flex-col items-center justify-center mb-4">
              <p className="text-xl font-semibold text-gray-600">已全部抽取完毕</p>
            </div>
            <p className="text-gray-500">点击"重置"可以重新开始</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};
