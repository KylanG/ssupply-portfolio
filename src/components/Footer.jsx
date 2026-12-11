'use client'
import { useTranslations } from 'next-intl'
import { useDarkMode } from '../context/DarkModeContext'
import Button from './Button'

export default function Footer() {
  const { darkMode } = useDarkMode()
  const t = useTranslations('footer')

  return (
    <footer className={`relative z-10 flex flex-col md:flex-row justify-between items-center px-8 py-6 font-secondary gap-4 transition-colors duration-300 ${darkMode ? "text-white" : "text-black"}`}>
      <div className="flex flex-col w-full justify-center items-center">
        <div className="flex flex-col items-center py-24 w-full">
          <h2 className="text-3xl md:text-4xl text-center font-primary uppercase mb-4">
            {t('ctaLine1')}<br />{t('ctaLine2')} <span aria-hidden="true">👋🏻</span>
          </h2>

          <p className={`text-base md:text-lg font-secondary text-center max-w-xl mb-8 ${darkMode ? 'text-white' : 'text-black'}`}>
            {t('email')}{" "}
            <a href="mailto:info@seansupply.com" className="underline">info@seansupply.com</a>
          </p>

          <div className="flex flex-row gap-3">
            <Button href="mailto:info@seansupply.com" variant="primary">
              <span>{t('sayHello')}</span><span aria-hidden="true">👋🏻</span>
            </Button>
          </div>
        </div>

        <div className="flex justify-center items-center w-full text-sm">
          <p>{t('copyright', { year: new Date().getFullYear() })}</p>
        </div>
      </div>
    </footer>
  )
}
