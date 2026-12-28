import Hero from '../Hero/Hero';
import ItemListContainer from '../ItemListContainer/ItemListContainer';
import CategoryGrid from '../CategoryGrid/CategoryGrid';

const Home = () => {
    return (
        <>
            <Hero />
            <ItemListContainer vistaPrevia />
            <CategoryGrid />
        </>
    );
};

export default Home;
