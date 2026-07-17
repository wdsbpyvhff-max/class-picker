import type { Student } from '@/types';

export function drawRandomStudent(students: Student[]): Student | null {
  const availableStudents = students.filter(s => !s.drawn);

  if (availableStudents.length === 0) {
    return null;
  }

  // Fisher-Yates 洗牌算法确保随机性
  const randomIndex = Math.floor(Math.random() * availableStudents.length);
  return availableStudents[randomIndex];
}