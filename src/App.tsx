import { lazy, Suspense } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { MouseGlow } from './components/MouseGlow'
import { ScrollProgress } from './components/ScrollProgress'

const HomePage = lazy(() => import('./pages/HomePage'))
const ProjectPage = lazy(() => import('./pages/ProjectPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

export default function App() {
  const location = useLocation()
  return (
    <>
      <MouseGlow />
      <ScrollProgress />
      <AnimatePresence mode="wait">
        <Suspense fallback={<div className="route-loader" role="status">Loading portfolio…</div>}>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: .3 }}
              >
                <HomePage />
              </motion.div>
            } />
            <Route path="/projects/:slug" element={
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: .35, ease: [.22, 1, .36, 1] }}
              >
                <ProjectPage />
              </motion.div>
            } />
            <Route path="/404" element={<NotFoundPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </AnimatePresence>
    </>
  )
}
