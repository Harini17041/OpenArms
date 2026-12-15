import Navbar from "../components/Navbar";
import Search from "../components/SearchBar";
import CategoryCard from "../components/CategoryCard";
import "../style/landing.css";

function Land() {
    return(
        <main>
            <Navbar />
            <div className="body">
                <Search />
                <CategoryCard />
            </div>
        </main>
    )
}

export default Land;