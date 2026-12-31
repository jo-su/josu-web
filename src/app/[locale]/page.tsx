import MainCard from '../../components/MainCard/MainCard';
import styles from '../../styles/Home.module.scss';
import LocalePicker from '../../components/LocalePicker/LocalePicker';


const Homepage = () => {
  return (
    <>
      <div className={styles.container}>
        <LocalePicker/>
        <div>
          <MainCard/>
        </div>
      </div>
    </>
  )
}

export default Homepage;
