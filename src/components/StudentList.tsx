import React from 'react';
import { CheckCircle } from 'lucide-react';
import { GenderIcon } from './GenderIcon';
import type { Student } from '@/types';

interface StudentListProps {
  students: Student[];
  showDrawn?: boolean;
}

export const StudentList: React.FC<StudentListProps> = ({ students, showDrawn = false }) => {
  const boyCount = students.filter(s => s.gender === '男').length;
  const girlCount = students.filter(s => s.gender === '女').length;

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <span className="text-lg font-semibold text-gray-700">
            总人数: {students.length}
          </span>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <GenderIcon gender="男" />
              <span className="text-sm text-gray-600">{boyCount}</span>
            </div>
            <div className="flex items-center gap-2">
              <GenderIcon gender="女" />
              <span className="text-sm text-gray-600">{girlCount}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="max-h-96 overflow-y-auto">
          <table className="w-full">
            <thead className="bg-gray-50 sticky top-0">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  序号
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  性别
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  姓名
                </th>
                {showDrawn && (
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    状态
                  </th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {students.map((student, index) => (
                <tr
                  key={student.id}
                  className={`transition-colors hover:bg-gray-50 ${
                    student.drawn ? 'bg-gray-100' : ''
                  }`}
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {index + 1}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <GenderIcon gender={student.gender} size={18} />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {student.name}
                  </td>
                  {showDrawn && (
                    <td className="px-6 py-4 whitespace-nowrap">
                      {student.drawn ? (
                        <div className="flex items-center gap-2">
                          <CheckCircle size={18} className="text-green-500" />
                          <span className="text-sm text-green-600">
                            已抽 (#{student.drawnOrder})
                          </span>
                        </div>
                      ) : (
                        <span className="text-sm text-gray-400">未抽取</span>
                      )}
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};