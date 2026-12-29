import Hero from '../Hero/Hero';
import ItemListContainer from '../ItemListContainer/ItemListContainer';
import CategoryGrid from '../CategoryGrid/CategoryGrid';
import Manifesto from '../Manifesto/Manifesto';
import Banner from '../Banner/Banner';
import LooksStrip from '../LooksStrip/LooksStrip';

const Home = () => {
    return (
        <>
            <Hero />
            <LooksStrip />
            <Manifesto />
            <CategoryGrid />
            <Banner />
            <ItemListContainer vistaPrevia />
        </>
    );
};

export default Home;
