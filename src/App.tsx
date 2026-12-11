import { Route, Routes } from 'react-router-dom'
import { MainLayout } from './components/MainLayout'
import { HomePage } from './components/HomePage'
import { SkillsPage } from './components/SkillsPage'
import { NotePage, NotesPage, NotFound } from './components/NotesPage'

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="skills" element={<SkillsPage />} />
        <Route path="notes" element={<NotesPage />} />
        <Route path="notes/:slug" element={<NotePage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
