import * as XLSX from 'xlsx';
import mammoth from 'mammoth';
import type { Student, SupportedFormat } from '@/types';

export function generateId(): string {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
}

export function getFileFormat(filename: string): SupportedFormat | null {
  const ext = filename.split('.').pop()?.toLowerCase();
  if (ext === 'txt') return 'txt';
  if (ext === 'xlsx' || ext === 'xls') return 'xlsx';
  if (ext === 'docx' || ext === 'doc') return 'docx';
  return null;
}

export function parseNameLine(line: string): Student | null {
  const trimmed = line.trim();
  if (!trimmed) return null;

  // 支持多种格式: "男生张三", "女 李四", "男-王五", "女生：赵六" 等
  const match = trimmed.match(/^(男|女|男生|女生)[\s\-:：]*(.+)$/);
  if (match) {
    const gender = match[1].startsWith('男') ? '男' : '女';
    const name = match[2].trim();
    if (name) {
      return { id: generateId(), gender, name, drawn: false };
    }
  }
  return null;
}

export async function parseTxtFile(file: File): Promise<Student[]> {
  const text = await file.text();
  const lines = text.split('\n');
  const students: Student[] = [];

  for (const line of lines) {
    const student = parseNameLine(line);
    if (student) {
      students.push(student);
    }
  }

  return students;
}

export async function parseExcelFile(file: File): Promise<Student[]> {
  const arrayBuffer = await file.arrayBuffer();
  const workbook = XLSX.read(arrayBuffer, { type: 'array' });
  const sheetName = workbook.SheetNames[0];
  const sheet = workbook.Sheets[sheetName];
  const data = XLSX.utils.sheet_to_json(sheet, { header: 1 }) as string[][];

  const students: Student[] = [];

  for (const row of data) {
    // 尝试组合所有单元格内容
    const combined = row.filter(cell => cell).join(' ');
    const student = parseNameLine(combined);
    if (student) {
      students.push(student);
    }
  }

  return students;
}

export async function parseWordFile(file: File): Promise<Student[]> {
  const arrayBuffer = await file.arrayBuffer();
  const result = await mammoth.extractRawText({ arrayBuffer });
  const lines = result.value.split('\n');
  const students: Student[] = [];

  for (const line of lines) {
    const student = parseNameLine(line);
    if (student) {
      students.push(student);
    }
  }

  return students;
}

export async function parseFile(file: File): Promise<Student[]> {
  const format = getFileFormat(file.name);

  if (!format) {
    throw new Error('不支持的文件格式');
  }

  switch (format) {
    case 'txt':
      return parseTxtFile(file);
    case 'xlsx':
      return parseExcelFile(file);
    case 'docx':
      return parseWordFile(file);
    default:
      throw new Error('不支持的文件格式');
  }
}