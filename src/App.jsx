import { Route, Routes } from "react-router-dom"
import ButtonHeader from "./component/header/ButtonHeader"
import TopHeader from "./component/header/TopHeader"
import Home from "./page/Home/Home"
import ProductDetails from "./page/ProductDetails/ProductDetails"
import Cart from "./page/Cart/Cart"
import Favorites from "./page/favorites/Favorites"
import { Toaster } from "react-hot-toast"
import CategoryPage from "./page/CategoryPage"
import { AnimatePresence } from "framer-motion"
import ScrollToTop from "./component/ScrollToTop"
import SearchResults from "./page/SearchResults"
import Register from "./page/Register/Register"

function App() {
  return (

    <>
      <header>
        <TopHeader />
        <ButtonHeader />
      </header>
      <Toaster
        position="bottom-right"
      />
      <ScrollToTop />
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products/:id" element={<ProductDetails />} />
          <Route path="/search" element={<SearchResults />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/favorites/" element={<Favorites />} />
          <Route path="/categorypage/:category" element={<CategoryPage />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </AnimatePresence>
    </>
  )
}

export default App
