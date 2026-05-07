import Navigation from "../components/Navigation.jsx";
import "../globals.css"

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
    >
      <body>
        <Navigation/>
        {children}
        
        </body>
    </html>
  );
}
