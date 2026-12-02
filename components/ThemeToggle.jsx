"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, ChevronsUpDown, Palette } from "lucide-react";
import { useAppTheme } from "@/app/context/ThemeContext";
import { cn } from "@/lib/utils";

export default function ThemeToggle({ className, align = "left", side = "top" }) {
    const { themeId, theme, themes, setTheme } = useAppTheme();
    const [open, setOpen] = useState(false);
    const containerRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (containerRef.current && !containerRef.current.contains(event.target)) {
                setOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div ref={containerRef} className={cn("relative w-full", className)}>
            <button
                type="button"
                onClick={() => setOpen((prev) => !prev)}
                aria-label="Switch theme"
                aria-expanded={open}
                className="flex w-full items-center justify-between gap-2.5 rounded-xl border border-sidebar-border bg-sidebar-foreground/[0.04] px-3 py-2 text-xs font-medium text-sidebar-foreground transition-colors hover:bg-sidebar-foreground/[0.08]"
            >
                <div className="flex min-w-0 items-center gap-2.5">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
                        <Palette className="h-3.5 w-3.5" />
                    </span>
                    <div className="min-w-0 text-left">
                        <div className="truncate text-xs font-medium text-sidebar-foreground">
                            {theme.name}
                        </div>
                    </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                    <div className="flex items-center -space-x-1">
                        {theme.swatches.slice(2, 5).map((color, idx) => (
                            <span
                                key={idx}
                                className="h-3 w-3 rounded-full border border-sidebar-border"
                                style={{ backgroundColor: color }}
                            />
                        ))}
                    </div>
                    <ChevronsUpDown className="h-3.5 w-3.5 text-muted-foreground" />
                </div>
            </button>

            {open && (
                <div
                    className={cn(
                        "absolute z-50 w-full min-w-[236px] rounded-xl border border-border bg-popover p-1.5 text-popover-foreground shadow-xl",
                        side === "top" ? "bottom-full mb-2" : "top-full mt-2",
                        align === "left" ? "left-0" : "right-0"
                    )}
                >
                    <div className="px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                        Select Theme
                    </div>
                    <div className="max-h-72 space-y-0.5 overflow-y-auto pr-0.5">
                        {themes.map((item) => {
                            const isActive = item.id === themeId;
                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => {
                                        setTheme(item.id);
                                        setOpen(false);
                                    }}
                                    className={cn(
                                        "flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs transition-colors",
                                        isActive
                                            ? "bg-primary/15 text-popover-foreground"
                                            : "text-popover-foreground/85 hover:bg-foreground/10 hover:text-popover-foreground"
                                    )}
                                >
                                    <div className="min-w-0 pr-2">
                                        <div className="flex items-center gap-1.5 font-medium">
                                            <span className="truncate">{item.name}</span>
                                            {isActive && <Check className="h-3.5 w-3.5 shrink-0 text-primary" />}
                                        </div>
                                        <p className="truncate text-[11px] text-muted-foreground">
                                            {item.description}
                                        </p>
                                    </div>
                                    <div className="flex shrink-0 items-center -space-x-1">
                                        {item.swatches.slice(0, 4).map((swatch, idx) => (
                                            <span
                                                key={idx}
                                                className="h-3 w-3 rounded-full border border-border"
                                                style={{ backgroundColor: swatch }}
                                            />
                                        ))}
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
}
