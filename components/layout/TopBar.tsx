"use client";

import React from "react";
import { Menu, Search, Plus } from "lucide-react";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { Avatar } from "../ui/Avatar";

export function TopBar() {
  return (
    <header className="flex items-center justify-between py-4 px-4 md:px-8 -mx-4 md:-mx-8 -mt-4 md:-mt-8 mb-6 bg-surface/98 backdrop-blur-sm border-b border-border-strong shadow-soft rounded-b-soft-lg">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" className="md:hidden text-secondary">
          <Menu className="h-5 w-5" />
        </Button>
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 bg-primary rounded-soft flex items-center justify-center text-white font-bold text-base shadow-soft">
            $
          </div>
          <h1 className="text-lg font-semibold hidden md:block tracking-tight text-primary">
            Wealth View
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-3 flex-1 justify-end max-w-xl ml-4">
        <div className="hidden md:block w-56">
          <Input placeholder="Search..." icon={<Search className="h-4 w-4" />} />
        </div>

        <Button variant="accent" size="icon" className="rounded-full h-10 w-10 shadow-accent">
          <Plus className="h-5 w-5" />
        </Button>

        <div className="flex items-center gap-2.5 pl-3 border-l border-border-strong">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium text-primary leading-tight">Naveen S</p>
            <p className="text-xs text-muted leading-tight">Admin</p>
          </div>
          <Avatar
            src="/avatar.png"
            fallback="NS"
          />
        </div>
      </div>
    </header>
  );
}
