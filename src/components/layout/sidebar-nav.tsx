'use client';

import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { ImageIcon, Mail, FileTextIcon } from 'lucide-react';

const links = [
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
    href: '/text-improve',
    label: 'Text Improve',
    icon: <FileTextIcon />,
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
              isActive={pathname.startsWith(link.href)}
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
