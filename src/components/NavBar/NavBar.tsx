import styles from './NavBar.module.css'

interface IProps {
  handleChoosedCategory: (category: string) => void,
  selectCategory: string,
  resetSelectedCategory: () => void
}


const NavBar = ({handleChoosedCategory, selectCategory, resetSelectedCategory}: IProps) => {
  return (
    <div className={styles.navbar}>
        <div onClick={() => handleChoosedCategory('phone')} className={selectCategory === 'phone' ? styles.active : ''}>Телефоны</div>
        <div onClick={() => handleChoosedCategory('laptop')} className={selectCategory === 'laptop' ? styles.active : ''}>Ноутбуки</div>
        <div onClick={() => handleChoosedCategory('monitor')} className={selectCategory === 'monitor' ? styles.active : ''}>Мониторы</div>
        {selectCategory && <button onClick={resetSelectedCategory} style={{margin: 10, padding: 10}}>Сбросить</button>}
    </div>
  )
}

export default NavBar