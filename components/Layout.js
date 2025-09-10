
import AnimatedNavbar from "../components/AnimatedNavbar"
import Footer from "../components/Footer"
import "./globals.css" 

export const metadata = {
  title: "MrkoRichh",
  description: "music from MrkoRichh",
  icons: {
    icon: "/favicon.ico", 
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AnimatedNavbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
