
export const metadata = {
  title: "Webobuzz Digital Marketing",
  description: "Smart digital marketing solutions for real business growth."
}

import './globals.css'
import "./provicypolicy.css";

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import 'bootstrap/dist/css/bootstrap.min.css';
 

export default function RootLayout({children}){
  return(
    <html lang="en">
      <body>
        <Navbar/>
        {children}
        <Footer/>
      </body>
    </html>
  )
}
