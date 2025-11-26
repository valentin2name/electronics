import { Link } from "react-router-dom"
import CardProduct from "../CardProduct/CardProduct"
import type { Product } from "../../types/product"
import styles from './Favorite.module.css'

interface IProps {
    favoriteProducts: Product[]
}

const Favorite = ({favoriteProducts}: IProps) => {
  return (
    <div className={styles.favoritePage}>
    <Link to='/'>Главная</Link>
    <div className={styles.favoriteGrid}>
        {favoriteProducts.length ? favoriteProducts.map((prod) => (
            <CardProduct key={prod.id} prod={prod}/>
        )) : <h3>В избранном нет товаров</h3>}
    </div>
    </div>
  )
}

export default Favorite