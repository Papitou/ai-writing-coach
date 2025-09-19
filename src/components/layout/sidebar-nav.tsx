'use client';

import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { ImageIcon, Mail, FileTextIcon, Info, Home } from 'lucide-react';

const links = [
  {
    href: '/',
    label: 'Home',
    icon: <Home />,
  },
  {
    href: '/text-improve',
    label: 'Text Improve',
    icon: <FileTextIcon />,
  },
  {
    href: '/image-to-post',
    label: 'Image to Post',
    icon: <ImageIcon />,
  },
  {
    href: '/audio-to-email',
    label: 'Audio to Email',
    icon: <Mail />,
  },
    {
    href: '/about',
    label: 'About',
    icon: <Info />,
  },
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
      {links.map((link) => (
        <SidebarMenuItem key={link.href}>
          <Link href={link.href} passHref legacyBehavior>
            <SidebarMenuButton
              isActive={pathname === link.href}
              tooltip={link.label}
            >
              {link.icon}
              <span>{link.label}</span>
            </SidebarMenuButton>
          </Link>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
