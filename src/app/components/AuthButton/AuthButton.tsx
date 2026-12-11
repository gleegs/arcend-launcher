import { useEffect, useState } from 'react'
import { clsx } from 'clsx'
import { LogIn, LogOut, X } from 'lucide-react'
import Button from '../Button/Button'
import HoverLabel from '../HoverLabel/HoverLabel'
import { isNoMinecraftError, useAuthStore } from '../../store/auth'

export default function AuthButton() {
  const state = useAuthStore((s) => s.state)
  const isLoading = useAuthStore((s) => s.isLoading)
  const error = useAuthStore((s) => s.error)
  const login = useAuthStore((s) => s.login)
  const logout = useAuthStore((s) => s.logout)
  const dismissError = useAuthStore((s) => s.dismissError)
  const init = useAuthStore((s) => s.init)
  const [confirmLogout, setConfirmLogout] = useState(false)
  const [hovering, setHovering] = useState(false)

  useEffect(() => {
    init()
  }, [init])

  if (state.status !== 'unauthenticated') {
    const profile = state.profile
    // La confirmation ne s'affiche que si le bouton est réellement survolé : le
    // clic d'activation de fenêtre (au retour du login Microsoft) n'est pas
    // précédé d'un mouseenter, donc il ne fait pas apparaître « Se déconnecter ? ».
    const showConfirm = confirmLogout && hovering
    const handleClick = () => {
      if (confirmLogout) {
        logout()
      } else {
        setConfirmLogout(true)
      }
    }
    return (
      <Button
        className={clsx(
          'group/label flex justify-center items-center gap-2 min-w-48 relative',
          showConfirm && 'border-red-500/70! border-2'
        )}
        onClick={handleClick}
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => {
          setHovering(false)
          setConfirmLogout(false)
        }}
      >
        <div
          className={clsx(
            'flex items-center gap-2 transition-opacity duration-200',
            showConfirm && 'opacity-0'
          )}
        >
          <span className="uppercase font-black text-xs">{profile.name}</span>
          <img
            src={`https://mc-heads.net/avatar/${encodeURIComponent(profile.name)}`}
            alt={profile.name}
            className="w-5 h-5 rounded-sm"
          />
        </div>
        <div
          className={clsx(
            'absolute inset-0 flex justify-center items-center gap-2 transition-opacity duration-200',
            showConfirm ? 'opacity-100' : 'opacity-0'
          )}
        >
          <LogOut className="text-white" />
          <span className="uppercase font-black text-xs">Se déconnecter ?</span>
        </div>
        {!showConfirm && <HoverLabel side="bottom">Compte Minecraft</HoverLabel>}
      </Button>
    )
  }

  const noMinecraft = error !== null && isNoMinecraftError(error)

  return (
    <div className="relative flex">
      <Button
        className="flex justify-center items-center gap-2 min-w-48 relative"
        disabled={isLoading}
        onClick={login}
      >
        <span className="uppercase font-black text-xs">Se connecter</span>
        <LogIn className="text-white" />
        {error && !noMinecraft && (
          <span
            className="absolute top-full left-0 right-0 mt-1 text-[10px] text-red-400 text-center"
            title={error}
          >
            Connexion échouée — voir les logs
          </span>
        )}
      </Button>
      {noMinecraft && (
        <div
          role="alert"
          className="absolute top-full right-0 mt-3 z-50 w-80 flex flex-col gap-3 rounded-2xl bg-black border border-border p-4 shadow-glass-lg"
          style={{ WebkitAppRegion: 'no-drag' }}
        >
          <div className="flex items-start justify-between gap-3">
            <span className="text-sm font-black uppercase">
              Minecraft introuvable sur ce compte
            </span>
            <button
              onClick={dismissError}
              className="text-white/40 hover:text-white transition-colors duration-250 shrink-0 cursor-pointer"
              aria-label="Fermer"
            >
              <X width={16} height={16} />
            </button>
          </div>
          <p className="text-xs text-white/70">
            Ce compte Microsoft ne possède pas Minecraft Java. Si vous avez plusieurs adresses mail,
            connectez-vous avec celle sur laquelle vous avez acheté le jeu.
          </p>
          <Button
            onClick={login}
            className="text-black bg-white text-xs uppercase font-black px-4 py-2"
          >
            Essayer un autre compte
          </Button>
        </div>
      )}
    </div>
  )
}
