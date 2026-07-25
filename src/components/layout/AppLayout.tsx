import { Outlet } from "react-router-dom"
import Sidebar from "@/components/layout/Sidebar"

const AppLayout = () => {
  return (
    <div className="min-h-svh">
      <Sidebar />
      <main className="pl-[72px] xl:pl-64">
        <Outlet />
      </main>
    </div>
  )
}

export default AppLayout
