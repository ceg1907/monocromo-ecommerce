import Hero from '../../features/home/components/Hero/Hero';
import ItemListContainer from '../../features/products/components/ItemListContainer/ItemListContainer';
import CategoryGrid from '../../features/home/components/CategoryGrid/CategoryGrid';
import Manifesto from '../../features/home/components/Manifesto/Manifesto';
import Banner from '../../features/home/components/Banner/Banner';
import LooksStrip from '../../features/looks/components/LooksStrip/LooksStrip';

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
