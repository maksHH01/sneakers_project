import { Route, Routes } from "react-router-dom";
import Header from "./components/header";
import Footer from "./components/footer";
import Main from "./pages/main";
import Cart from "./pages/cart";
import CartProvider from "./context/cartContext";
import Contacts from "./pages/contacts";

function App() {
  return (
    <CartProvider>
      <div className="flexContainer">
        <Header />
        <Routes>
          <Route path="/" element={<Main />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/contacts" element={<Contacts />} />
        </Routes>
        <Footer />
      </div>
    </CartProvider>
  );
}

export default App;
