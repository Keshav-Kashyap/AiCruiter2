"use client"

import { Button } from "@/components/ui/button"
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarTrigger,
    useSidebar
} from "@/components/ui/sidebar"
import { SideBarOptions } from "@/services/Constants"
import { Plus, PanelLeftClose, PanelLeft } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import ThemeToggle from "@/components/ThemeToggle"

export function AppSidebar() {
    const path = usePathname();
    const { state } = useSidebar();
    const isCollapsed = state === "collapsed";

    return (
        <TooltipProvider>
            <Sidebar
                collapsible="icon"
                className="border-r border-sidebar-border bg-sidebar text-sidebar-foreground shadow-lg"
                style={{
                    "--sidebar-width": "280px",
                    "--sidebar-width-icon": "60px"
                }}
            >
                <SidebarHeader className='relative p-4 bg-sidebar border-b border-sidebar-border'>
                    <div className="flex items-center justify-center w-full">
                        <div className="flex items-center gap-2 overflow-hidden">
                            {!isCollapsed && (
                                <div className="flex items-center gap-2 animate-in fade-in-0 slide-in-from-left-2 duration-300">
                                    <Image
                                        src={'/logo2.png'}
                                        alt="logo"
                                        width={60}
                                        height={60}
                                        className="w-[50px] h-auto "
                                    />
                                    <span className="text-xl font-bold text-sidebar-foreground">QRA</span>
                                </div>
                            )}
                        </div>
                        <SidebarTrigger className="ml-auto cursor-pointer hover:bg-sidebar-accent rounded-lg p-1.5 transition-colors">
                            {isCollapsed ?
                                <PanelLeft className="h-6 w-6 text-muted-foreground" /> :
                                <PanelLeftClose className="h-6 w-6 text-muted-foreground" />
                            }
                        </SidebarTrigger>
                    </div>
                </SidebarHeader>

                <SidebarContent className={`py-4 ${isCollapsed ? 'px-1' : 'px-3'}`}>
                    <SidebarGroup>
                        <div className={`mb-6 ${isCollapsed ? 'flex justify-center' : ''}`}>
                            {isCollapsed ? (
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <Link href="/dashboard/create-interview">
                                            <Button
                                                size="sm"
                                                className="btn-primary w-10 h-10 p-0 shadow-md hover:shadow-lg transition-all duration-200 hover:scale-105 rounded-xl"
                                            >
                                                <Plus className="h-5 w-5" />
                                            </Button>
                                        </Link>
                                    </TooltipTrigger>
                                    <TooltipContent side="right" className="font-medium">
                                        Create New Interview
                                    </TooltipContent>
                                </Tooltip>
                            ) : (
                                <Link href="/dashboard/create-interview" className="w-full">
                                    <Button
                                        className="btn-primary w-full shadow-md hover:shadow-lg transition-all duration-200 hover:scale-[1.02] rounded-xl font-medium"
                                    >
                                        <Plus className="h-4 w-4 mr-2" />
                                        Create New Interview
                                    </Button>
                                </Link>
                            )}
                        </div>

                        {!isCollapsed && (
                            <div className="px-3 py-2 mb-3">
                                <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Menu</h3>
                            </div>
                        )}

                        <SidebarMenu className={`space-y-1 ${isCollapsed ? 'flex flex-col items-center' : ''}`}>
                            {SideBarOptions.map((option, index) => (
                                <SidebarMenuItem key={index} className={isCollapsed ? 'w-full flex justify-center' : ''}>
                                    {isCollapsed ? (
                                        <Tooltip>
                                            <TooltipTrigger asChild>
                                                <SidebarMenuButton
                                                    asChild
                                                    className={`
                                                        w-12 h-12 p-0 rounded-xl transition-all duration-200
                                                        hover:bg-sidebar-foreground/10 hover:scale-105 group
                                                        ${path === option.path
                                                            ? 'bg-primary/20 border border-primary/40 shadow-sm text-sidebar-foreground'
                                                            : 'hover:shadow-sm'
                                                        }
                                                    `}
                                                >
                                                    <Link href={option.path} className="flex items-center justify-center w-full h-full">
                                                        <option.icon
                                                            className={`h-5 w-5 transition-colors ${path === option.path
                                                                ? 'text-sidebar-foreground'
                                                                : 'text-muted-foreground group-hover:text-sidebar-foreground'
                                                                }`}
                                                        />
                                                    </Link>
                                                </SidebarMenuButton>
                                            </TooltipTrigger>
                                            <TooltipContent side="right" className="font-medium">
                                                {option.name}
                                            </TooltipContent>
                                        </Tooltip>
                                    ) : (
                                        <SidebarMenuButton
                                            asChild
                                            className={`
                                                flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200
                                                hover:bg-sidebar-foreground/10 hover:scale-[1.01] hover:shadow-sm group
                                                ${path === option.path
                                                    ? 'bg-primary/20 border border-primary/40 shadow-sm text-sidebar-foreground'
                                                    : 'text-sidebar-foreground/80 hover:text-sidebar-foreground'
                                                }
                                            `}
                                        >
                                            <Link href={option.path} className="flex items-center gap-3 w-full">
                                                <div className={`
                                                    w-6 h-6 rounded-lg flex items-center justify-center transition-colors
                                                    ${path === option.path
                                                        ? 'bg-primary/30 text-sidebar-foreground'
                                                        : 'text-muted-foreground group-hover:bg-sidebar-foreground/10 group-hover:text-sidebar-foreground'
                                                    }
                                                `}>
                                                    <option.icon className="h-4 w-4" />
                                                </div>
                                                <span className={`text-sm font-medium transition-colors ${path === option.path
                                                    ? 'text-sidebar-foreground font-semibold'
                                                    : 'text-sidebar-foreground/80 group-hover:text-sidebar-foreground'
                                                    }`}>
                                                    {option.name}
                                                </span>
                                                {path === option.path && (
                                                    <div className="ml-auto flex items-center">
                                                        <div className="w-1.5 h-1.5 bg-sidebar-foreground rounded-full animate-pulse" />
                                                    </div>
                                                )}
                                            </Link>
                                        </SidebarMenuButton>
                                    )}
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroup>
                </SidebarContent>

                <SidebarFooter className={`border-t border-sidebar-border bg-sidebar ${isCollapsed ? 'p-2' : 'p-3'}`}>
                    {!isCollapsed ? (
                        <div className="space-y-2">
                            <ThemeToggle align="left" side="top" className="w-full" />
                            <p className="text-xs text-muted-foreground/80 font-medium px-1">© 2024 Interview AI</p>
                        </div>
                    ) : null}
                </SidebarFooter>
            </Sidebar>
        </TooltipProvider>
    )
}