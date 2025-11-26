import { useEffect, useState } from "react"
import type { Product } from "./types/product"
import { Route, Routes } from "react-router-dom"
import Main from "./components/Main"
import Favorite from "./components/Favorite/Favorite"



function App() {

  const [products, setProducts] = useState<Product[]>([])
  const [favoriteProducts, setFavoriteProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(false)

  const [inputValue, setInputValue] = useState('')
  const [openNavbar, setOpenNavbar] = useState(false)
  const [selectCategory, setSelectCategory] = useState('')
  // const [favoritesIds, setFavoritesIds] = useState<number[]>([])

  useEffect(() => {
    setLoading(true)
    fetch(`http://localhost:3000/products?q=${inputValue}&category_like=${selectCategory}`)
    .then((response) => response.json())
    .then(data => {
      setProducts(data)
      setLoading(false)
    })
  .catch(error => console.log(error))
  }, [inputValue, selectCategory])


  const loadFavorite = () => {
    fetch('http://localhost:3000/favoritesProducts')
    .then((response) => response.json())
    .then((data) => setFavoriteProducts(data))
    .catch(error => console.log(error))
  }

  useEffect(() => {
    loadFavorite()
  }, [])

  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value)
  }

  const handleOpenNavbar = () => {
    setOpenNavbar(!openNavbar)
  }

  // const filteredProduct = products.filter((prod) => prod.brand.toLowerCase().includes(inputValue))


  // const filteredProduct = products.filter((prod) => prod.category.includes(selectCategory) && prod.brand.toLowerCase().includes(inputValue.toLowerCase()))

  // prod.brand.toLowerCase().includes(inputValue)

  const handleChoosedCategory = (category: string) => {
    setSelectCategory(category)
  }

  const resetSelectedCategory = () => {
    if(selectCategory.length) {
    setSelectCategory('')
    }
  }

  const addToFavorites = (product: Product) => {
    // if(favoritesIds.includes(id)) {
    //   setFavoritesIds(favoritesIds.filter((prod) => prod !== id))
    //   return
    // }
    // setFavoritesIds([...favoritesIds, id])
    console.log(product)

    if(favoriteProducts.some((prod) => prod.id === product.id)) {
      
      fetch(`http://localhost:3000/favoritesProducts/${product.id}`, {
        method: "DELETE"
      }).then(result => loadFavorite())

    } else {
      
      fetch('http://localhost:3000/favoritesProducts', {
        method: "POST",
        body: JSON.stringify(product),
        headers: {
          "Content-Type" : "application/json"
        }
      }).then(result => loadFavorite())

    }

  }
  

  return (
    <Routes>
        <Route path="/" 
        element={
          <Main inputValue={inputValue}
          handleChange={handleChange}
          handleOpenNavbar={handleOpenNavbar}
          openNavbar={openNavbar}
          handleChoosedCategory={handleChoosedCategory}
          selectCategory={selectCategory}
          resetSelectedCategory={resetSelectedCategory}
          products={products}
          addToFavorites={addToFavorites}
          favoritesIds={favoriteProducts.map(i => i.id)}
          loading={loading}/>
        }/>
        <Route path="/favorite" element={ <Favorite favoriteProducts={favoriteProducts}/> }/>
    </Routes>
  )
}

export default App
