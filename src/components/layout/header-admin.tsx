"use client";

import { useAuth } from "@/contexts/auth-context";
import {
  Bell,
  Menu,
  Sun,
  Moon,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

interface HeaderAdminProps {
  user: { id: string; email: string; full_name: string; role: string };
  onMenuToggle: () => void;
  onSignOut: () => Promise<void>;
}

export function HeaderAdmin({ user, onMenuToggle, onSignOut }: HeaderAdminProps) {
  const { signOut } = useAuth();

  return (
    <header className="sticky top-0 z-40 flex h-16 items-center justify-between px-6 bg-white border-b border-gray-200">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={onMenuToggle} className="md:hidden">
          <Menu className="h-5 w-5" />
        </Button>
        <h1 className="font-display text-xl font-bold tracking-tight hidden md:block">
          Ahladha Productions Admin
        </h1>
      </div>

      <div className="flex items-center gap-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="hidden md:flex items-center gap-2">
              <User className="h-4 w-4" />
              <span>{user.full_name}</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem className="text-sm">
              {user.email}
            </DropdownMenuItem>
            <DropdownMenuItem className="text-sm text-gray-500">{user.role}</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => { onSignOut(); }}>
              Sign Out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
