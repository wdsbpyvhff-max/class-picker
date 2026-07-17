import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AppState, Student, ClassList } from '@/types';

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      classList: null,
      drawnStudents: [],
      currentStudent: null,
      isDrawing: false,

      setClassList: (classList: ClassList) => {
        set({ classList, drawnStudents: [], currentStudent: null });
      },

      addDrawnStudent: (student: Student) => {
        const { drawnStudents, classList } = get();
        if (!classList) return;

        const updatedStudents = classList.students.map(s =>
          s.id === student.id ? { ...s, drawn: true, drawnOrder: drawnStudents.length + 1 } : s
        );

        set({
          drawnStudents: [...drawnStudents, { ...student, drawn: true, drawnOrder: drawnStudents.length + 1 }],
          classList: { ...classList, students: updatedStudents },
        });
      },

      setCurrentStudent: (student: Student | null) => {
        set({ currentStudent: student });
      },

      setIsDrawing: (isDrawing: boolean) => {
        set({ isDrawing });
      },

      resetDrawn: () => {
        const { classList } = get();
        if (!classList) return;

        const resetStudents = classList.students.map(s => ({ ...s, drawn: false, drawnOrder: undefined }));

        set({
          drawnStudents: [],
          currentStudent: null,
          classList: { ...classList, students: resetStudents },
        });
      },

      resetAll: () => {
        set({
          classList: null,
          drawnStudents: [],
          currentStudent: null,
          isDrawing: false,
        });
      },
    }),
    {
      name: 'class-picker-storage',
      partialize: (state) => ({
        classList: state.classList,
        drawnStudents: state.drawnStudents,
      }),
    }
  )
);