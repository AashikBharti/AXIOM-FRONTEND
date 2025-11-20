import React from 'react';
import { DesktopHeader } from './DesktopHeader';
import { MobileHeader } from './MobileHeader';
import { SubHeader } from './SubHeader';
import { FavoritesBar } from './FavoritesBar';

export const Header: React.FC = () => {
  return (
    <header>
      <DesktopHeader />
      <FavoritesBar />
      <SubHeader />
      <MobileHeader />
    </header>
  );
};