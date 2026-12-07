
import './globals.css'

export const metadata = {
  title: 'JustNotes',
  description: 'Your personal space for notes',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
