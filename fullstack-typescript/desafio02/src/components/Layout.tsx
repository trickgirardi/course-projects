import { Footer } from "./Footer"
import { Header } from "./Header/Header"

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
}

export const Layout = ({ children, title = "Dio Bank" }: LayoutProps) => {
  return(
    <>
      <Header title={title} />
      { children }
      <Footer />
    </>
  )
}
