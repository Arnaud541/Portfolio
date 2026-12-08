import Header from './components/Header'
import Hero from './components/Hero'
import { useTheme } from './hooks/useTheme'

export default function App() {
  const { theme, toggle } = useTheme()

  return (
    <>
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-wine focus:px-4 focus:py-2 focus:text-white"
      >
        Aller au contenu
      </a>
      <div id="top" />
      <Header theme={theme} onToggleTheme={toggle} />
      <main id="contenu" className="mx-auto flex max-w-[1120px] flex-col gap-10 px-6 pb-10">
        <Hero />
      </main>
    </>
  )
}
