import Navbar from './components/Navbar'
import ProfileHeader from './components/ProfileHeader'
import ProfileAbout from './components/ProfileAbout'
import SkillList from './components/SkillList'
import ProjectGrid from './components/ProjectGrid'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#101827]">
      <Navbar />
      <main>
        <ProfileHeader />
        <ProfileAbout />
        <SkillList />
        <ProjectGrid />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}