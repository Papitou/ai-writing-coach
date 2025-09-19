'use client';

import { useState, useEffect } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuCheckboxItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Accessibility } from 'lucide-react';
import {
  toggleDyslexiaMode,
  toggleHighContrast,
  enableKeyboardNav,
  enableVoiceCommands,
} from '@/core/accessibility/accessibilityManager';

export function AccessibilityMenu() {
  const [isDyslexiaMode, setIsDyslexiaMode] = useState(false);
  const [isHighContrast, setIsHighContrast] = useState(false);
  const [isKeyboardNav, setIsKeyboardNav] = useState(true);
  const [isVoiceCommands, setIsVoiceCommands] = useState(false);

  useEffect(() => {
    toggleDyslexiaMode(isDyslexiaMode);
  }, [isDyslexiaMode]);

  useEffect(() => {
    toggleHighContrast(isHighContrast);
  }, [isHighContrast]);

  useEffect(() => {
    enableKeyboardNav(isKeyboardNav);
  }, [isKeyboardNav]);
  
  useEffect(() => {
    // Voice commands are a stub for now
    // enableVoiceCommands(isVoiceCommands);
  }, [isVoiceCommands]);

  const handleVoiceCommandToggle = () => {
    // Directly call the stub function to show alert
    enableVoiceCommands(!isVoiceCommands); 
    setIsVoiceCommands(!isVoiceCommands);
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon" aria-label="Accessibility Settings">
          <Accessibility className="size-5" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Accessibility Settings</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuCheckboxItem
          checked={isDyslexiaMode}
          onCheckedChange={setIsDyslexiaMode}
        >
          Dyslexia Mode
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem
          checked={isHighContrast}
          onCheckedChange={setIsHighContrast}
        >
          High Contrast
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem
          checked={isKeyboardNav}
          onCheckedChange={setIsKeyboardNav}
        >
          Keyboard Navigation
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem
          checked={isVoiceCommands}
          onCheckedChange={handleVoiceCommandToggle}
        >
          Voice Commands (Stub)
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
