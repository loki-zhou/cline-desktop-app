import React from 'react';
import ClineWebView from '@/components/ClineWebView';
import { RIGHTBARITEMKEYS } from '@/constants';
import type { RightBarItem } from '@/components/SideBar';

const ClineExtension: RightBarItem = {
  title: RIGHTBARITEMKEYS.Cline,
  key: RIGHTBARITEMKEYS.Cline,
  icon: <i className="ri-robot-line" />,
  components: <ClineWebView />,
};

export default ClineExtension;
