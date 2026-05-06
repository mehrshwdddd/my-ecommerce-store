'use client';

import { ProtectedRoute } from './ProtectedRoute';
import { ReactNode } from 'react';

interface LayoutContentProps {
  children: ReactNode;
}

export function LayoutContent({ children }: LayoutContentProps) {
  return <ProtectedRoute>{children}</ProtectedRoute>;
}
