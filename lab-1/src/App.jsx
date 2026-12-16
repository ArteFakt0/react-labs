import ProfileCard from './components/ProfileCard.jsx'

function App() {
  return (
    <main className="profile-card-page">
      <ProfileCard
        name="Артур"
        group="313"
        technologies={['React', 'TypeScript', 'Next.js']}
      />
    </main>
  )
}

export default App
