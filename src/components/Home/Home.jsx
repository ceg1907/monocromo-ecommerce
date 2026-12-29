import Hero from '../Hero/Hero';
import ItemListContainer from '../ItemListContainer/ItemListContainer';
import CategoryGrid from '../CategoryGrid/CategoryGrid';
import Manifesto from '../Manifesto/Manifesto';

const Home = () => {
    return (
        <>
            <Hero />
            <Manifesto />
            <CategoryGrid />
            <ItemListContainer vistaPrevia />
        </>
    );
};

export default Home;
