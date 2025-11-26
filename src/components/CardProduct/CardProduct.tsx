import type { Product } from '../../types/product'
import styles from './CardProduct.module.css'
import { FaRegHeart, FaHeart } from "react-icons/fa6";

interface IProps {
    prod: Product,
    addToFavorites?: (product: Product) => void,
    favoritesIds?: number[]
}

const CardProduct = ({prod, addToFavorites, favoritesIds}: IProps) => {
  return (
    <div className={styles.card}>
        <img src={prod.img} alt="product" />
        <div className={styles.wrapp}>
          <div>
            <div>{prod.brand}</div>
            <div>Рейтинг: {prod.rating}</div>
            <div>Модель: {prod.model}</div>
            <b>{prod.price}</b>
          </div>
          {addToFavorites && favoritesIds && ( // проверяем существование
            <div onClick={() => addToFavorites(prod)}>
              {favoritesIds.includes(prod.id) ? (
                <FaHeart style={{fontSize: '28px', marginRight: 25}} color="red"/>
              ) : (
                <FaRegHeart style={{fontSize: '28px', marginRight: 25}}/>
              )}
            </div>
          )}
        </div>
    </div>
  )
}

export default CardProduct