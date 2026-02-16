
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import PublicGallery from './components/PublicGallery';
import AdminPanel from './components/AdminPanel';
import TeacherProfile from './components/TeacherProfile';
import SubjectsView from './components/SubjectsView';
import LessonPlansView from './components/LessonPlansView';
import { ViewMode } from './types';

const App: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>(ViewMode.HOME);

  const renderContent = () => {
    switch (viewMode) {
      case ViewMode.HOME: return <PublicGallery />;
      case ViewMode.TEACHER: return <TeacherProfile />;
      case ViewMode.SUBJECTS: return <SubjectsView />;
      case ViewMode.LESSON_PLANS: return <LessonPlansView />;
      case ViewMode.ADMIN: return <AdminPanel />;
      default: return <PublicGallery />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar currentView={viewMode} onViewChange={setViewMode} />
      
      <main className="flex-grow animate-fadeIn">
        {renderContent()}
      </main>

      <footer className="bg-white border-t border-gray-200 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center space-x-6 mb-4">
             <i className="fas fa-laptop-code text-blue-900 text-3xl"></i>
          </div>
          <p className="text-gray-900 font-bold mb-1">
            แผนกวิชาเทคโนโลยีสารสนเทศ วิทยาลัยการอาชีพบ้านผือ
          </p>
          <p className="text-gray-400 text-xs">
            © 2024 Banphue Industrial and Community Education College | IT Department Information System
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
