import Hero from '../Hero/Hero';
import ItemListContainer from '../ItemListContainer/ItemListContainer';
import CategoryGrid from '../CategoryGrid/CategoryGrid';
import Manifesto from '../Manifesto/Manifesto';
import Banner from '../Banner/Banner';

const Home = () => {
    return (
        <>
            <Hero />
            <Manifesto />
            <CategoryGrid />
            <Banner />
            <ItemListContainer vistaPrevia />
        </>
    );
};

export default Home;
