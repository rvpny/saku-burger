import Navbar from '@/components/site/Navbar'
import Footer from '@/components/site/Footer'
import CartDrawer from '@/components/site/CartDrawer'
import ChatWidget from '@/components/site/ChatWidget'

export default function StoreLayout({ children }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
      <CartDrawer />
      <ChatWidget />
    </>
  )
}
