import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ImportPage } from '@/pages/ImportPage';
import { PickerPage } from '@/pages/PickerPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ImportPage />} />
        <Route path="/picker" element={<PickerPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;