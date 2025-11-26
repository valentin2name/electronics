import { Link } from 'react-router-dom';
import styles from './Header.module.css'
import { BiSolidCategory } from "react-icons/bi";

interface IProps {
    inputValue: string,
    handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void,
    handleOpenNavbar: () => void
}

const Header = ({inputValue, handleChange, handleOpenNavbar}: IProps) => {
  return (
    <header className={styles.header}>
        <div className={styles.complex}>
          <img width={40} src="https://www.freeiconspng.com/uploads/hd-blue-red-logo-design-png-transparent-background-21.png" alt="logotip" />
          <h1>logo</h1>
        </div>
        <BiSolidCategory style={{ fontSize: '32px' }} onClick={handleOpenNavbar}/>
        <input type="text" value={inputValue} onChange={handleChange}/>
        <Link to='/favorite'>Избранное</Link>
        <div>
          <p>account</p>
        </div>
    </header>
  )
}

export default Header