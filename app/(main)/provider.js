import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar'
import React from 'react'
import { AppSidebar } from "./_components/AppSidebar"
import WelcomeContainer from './dashboard/_components/WelcomeContainer'
import MobileNavigation from './dashboard/_components/MobileNavigation'
import BackgroundLines from '@/components/Background'

const DashboardProvider = ({ children }) => {
    return (
        <SidebarProvider>
            <AppSidebar />


            <div className='min-h-screen bg-background text-foreground px-4 sm:px-8 lg:px-10 py-5 w-full transition-colors'>


                {/* <SidebarTrigger /> */}

                <div className="block md:hidden">
                    <MobileNavigation />
                </div>


           

                {children}


            </div>



        </SidebarProvider>


    )
}

export default DashboardProvider


