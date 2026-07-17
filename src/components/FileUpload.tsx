import React, { useCallback, useState } from 'react';
import { Upload, FileText, FileSpreadsheet, File } from 'lucide-react';
import { parseFile } from '@/utils/fileParser';
import type { Student } from '@/types';

interface FileUploadProps {
  onUpload: (students: Student[]) => void;
}

export const FileUpload: React.FC<FileUploadProps> = ({ onUpload }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = useCallback(async (file: File) => {
    setIsProcessing(true);
    setError(null);

    try {
      const students = await parseFile(file);
      if (students.length === 0) {
        setError('未能在文件中找到学生信息,请检查文件格式是否正确(性别+姓名)');
      } else {
        onUpload(students);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : '文件解析失败');
    } finally {
      setIsProcessing(false);
    }
  }, [onUpload]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    if (file) {
      handleFile(file);
    }
  }, [handleFile]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFile(file);
    }
  }, [handleFile]);

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={`
          border-4 border-dashed rounded-2xl p-12
          flex flex-col items-center justify-center gap-6
          transition-all duration-300 cursor-pointer
          ${isDragging
            ? 'border-primary bg-primary/10 scale-105'
            : 'border-gray-300 hover:border-primary hover:bg-primary/5'
          }
          ${isProcessing ? 'opacity-60 pointer-events-none' : ''}
        `}
      >
        <input
          type="file"
          accept=".txt,.xlsx,.xls,.docx,.doc"
          onChange={handleInputChange}
          className="hidden"
          id="file-upload"
          disabled={isProcessing}
        />

        <label htmlFor="file-upload" className="cursor-pointer">
          <Upload
            size={64}
            className={`transition-all duration-300 ${
              isDragging ? 'text-primary scale-110' : 'text-gray-400'
            }`}
          />
        </label>

        <div className="text-center">
          <h3 className="text-xl font-semibold text-gray-700 mb-2">
            {isProcessing ? '正在处理...' : '拖拽文件到此处或点击上传'}
          </h3>
          <p className="text-sm text-gray-500">
            支持 TXT、Word、Excel 格式
          </p>
        </div>

        <div className="flex gap-4">
          <div className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg">
            <FileText size={20} className="text-primary" />
            <span className="text-sm text-gray-600">.txt</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg">
            <File size={20} className="text-primary" />
            <span className="text-sm text-gray-600">.docx</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg">
            <FileSpreadsheet size={20} className="text-primary" />
            <span className="text-sm text-gray-600">.xlsx</span>
          </div>
        </div>

        {error && (
          <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-600 text-sm">{error}</p>
          </div>
        )}
      </div>
    </div>
  );
};