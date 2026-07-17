export interface Student {
  id: string;
  gender: '男' | '女';
  name: string;
  drawn: boolean;
  drawnOrder?: number;
}

export interface ClassList {
  id: string;
  name: string;
  students: Student[];
  createdAt: string;
}

export interface AppState {
  classList: ClassList | null;
  drawnStudents: Student[];
  currentStudent: Student | null;
  isDrawing: boolean;

  setClassList: (classList: ClassList) => void;
  addDrawnStudent: (student: Student) => void;
  setCurrentStudent: (student: Student | null) => void;
  setIsDrawing: (isDrawing: boolean) => void;
  resetDrawn: () => void;
  resetAll: () => void;
}

export type SupportedFormat = 'txt' | 'xlsx' | 'docx';