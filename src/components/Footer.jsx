import { profile } from '../data/resume'

export default function Footer() {
  return (
    <footer className="footer">
      <p>
        © {new Date().getFullYear()} {profile.name}
      </p>
      <p className="footer-note">Built with React &amp; Vite</p>
    </footer>
  )
}
