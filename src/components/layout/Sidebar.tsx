import { Home, Menu, Plus, Search, User } from "lucide-react"
import { NavLink, useNavigate } from "react-router-dom"
import { cn } from "@/lib/utils"

const navItemClass =
  "flex items-center gap-4 rounded-xl px-3 py-3 text-white/70 transition-colors hover:bg-white/10 hover:text-white"

const Sidebar = () => {
  const navigate = useNavigate()

  return (
    <aside className="fixed inset-y-0 left-0 z-20 flex w-[72px] flex-col border-r border-white/10 bg-neutral-950 px-2 py-5 xl:w-64 xl:px-3">
      <div className="mb-8 flex items-center gap-2.5 px-2">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500">
          <span className="text-sm font-bold text-white">A</span>
        </div>
        <span className="hidden text-lg font-bold text-white xl:inline">
          alô<span className="text-emerald-400">•</span>comunidade
        </span>
      </div>

      <nav className="flex flex-col gap-1">
        <NavLink
          to="/home"
          className={({ isActive }) =>
            cn(navItemClass, isActive && "text-white")
          }
        >
          {({ isActive }) => (
            <>
              <Home size={26} />
              <span
                className={cn(
                  "hidden text-[15px] xl:inline",
                  isActive && "font-semibold"
                )}
              >
                Início
              </span>
            </>
          )}
        </NavLink>

        <button type="button" className={navItemClass}>
          <Search size={26} />
          <span className="hidden text-[15px] xl:inline">Pesquisar</span>
        </button>

        <button
          type="button"
          onClick={() => navigate("/criar")}
          className={navItemClass}
        >
          <Plus size={26} />
          <span className="hidden text-[15px] xl:inline">Criar</span>
        </button>

        <button type="button" className={navItemClass}>
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10">
            <User size={16} />
          </span>
          <span className="hidden text-[15px] xl:inline">Perfil</span>
        </button>
      </nav>

      <button type="button" className={cn(navItemClass, "mt-auto")}>
        <Menu size={26} />
        <span className="hidden text-[15px] xl:inline">Sobre</span>
      </button>
    </aside>
  )
}

export default Sidebar
