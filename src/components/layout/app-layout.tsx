'use client';

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarInset,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { ReactNode } from 'react';
import { SidebarNav } from './sidebar-nav';
import { BookText } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { AccessibilityMenu } from '../features/accessibility-menu';

export function AppLayout({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="p-4">
          <Link href="/" className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="size-10 bg-primary text-primary-foreground rounded-lg"
              aria-label="Home"
            >
              <BookText className="size-5" />
            </Button>
            <h1 className="text-xl font-headline font-semibold text-sidebar-foreground">
              AI Studio
            </h1>
          </Link>
        </SidebarHeader>
        <SidebarContent>
          <SidebarNav />
        </SidebarContent>
        <SidebarFooter className="p-4"></SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-14 items-center gap-4 border-b bg-card px-6">
          <SidebarTrigger className="md:hidden" />
          <div className="flex-1"></div>
          <AccessibilityMenu />
        </header>
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
