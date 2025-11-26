import type { Product } from "../types/product"
import CardProduct from "./CardProduct/CardProduct"
import Header from "./Header/Header"
import NavBar from "./NavBar/NavBar"



interface IProps {
    inputValue: string,
    handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void,
    handleOpenNavbar: () => void,
    openNavbar: boolean,
    handleChoosedCategory: (text: string) => void,
    selectCategory: string,
    resetSelectedCategory: () => void,
    products: Product[],
    addToFavorites: (product: Product) => void,
    favoritesIds: number[],
    loading: boolean
}

const Main = ({inputValue, handleChange, handleOpenNavbar, openNavbar, handleChoosedCategory, selectCategory, resetSelectedCategory, products, addToFavorites, favoritesIds, loading}: IProps) => {
  return (
    <div className="container">
    <Header inputValue={inputValue} handleChange={handleChange} handleOpenNavbar={handleOpenNavbar}/>
    {loading && <h1>Loading...</h1>}
    {openNavbar && <NavBar handleChoosedCategory={handleChoosedCategory} selectCategory={selectCategory} resetSelectedCategory={resetSelectedCategory}/>}
    <div className="block">
        {products.map((prod) => (
        <CardProduct key={prod.id} prod={prod} addToFavorites={addToFavorites} favoritesIds={favoritesIds}/>
    ))}
    </div>
    </div>
  )
}

export default Main