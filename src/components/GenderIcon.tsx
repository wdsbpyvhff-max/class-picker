import React from 'react';
import { User, Users } from 'lucide-react';

interface GenderIconProps {
  gender: '男' | '女';
  size?: number;
  className?: string;
}

export const GenderIcon: React.FC<GenderIconProps> = ({ gender, size = 20, className = '' }) => {
  if (gender === '男') {
    return <User size={size} className={`text-boy ${className}`} />;
  }
  return <Users size={size} className={`text-girl ${className}`} />;
};