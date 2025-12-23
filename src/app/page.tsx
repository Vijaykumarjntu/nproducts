import ProductGrid from './components/ProductGrid';
import Filters from './components/Filters';
import './styles/product-grid.css';

export default async function HomePage() {
  // Server-side data fetching for SSR
  const products = await getProducts();
  
  return (
    <>
      {/* Hero Section */}
      <section className="hero-section">
        <h1 className="hero-title">DISCOVER OUR PRODUCTS</h1>
        <p className="hero-description">
          Lorem ipsum dolor sit amet consectetur. Amet est posuere rhoncus scelerisque. 
          Dolor integer scelerisque nibh amet mi ut elementum dolor.
        </p>
        
        <div className="products-header">
          <span className="products-count">3425 ITEMS</span>
          <div className="products-controls">
            <button className="filter-toggle-btn">HIDE FILTER</button>
            <select className="sort-select">
              <option>RECOMMENDED</option>
              <option>NEWEST FIRST</option>
              <option>POPULAR</option>
              <option>PRICE: HIGH TO LOW</option>
              <option>PRICE: LOW TO HIGH</option>
            </select>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="main-layout">
        {/* Filters Sidebar */}
        <Filters />

        {/* Products Grid */}
        <div style={{ flex: 1 }}>
          <ProductGrid initialProducts={products} />
          
          {/* Product Badges */}
          <div className="product-badges">
            <span className="badge badge-customizable">CUSTOMIZABLE</span>
            <span className="badge badge-new">NEW PRODUCT</span>
          </div>
        </div>
      </div>
    </>
  );
}

async function getProducts() {
  try {
    const res = await fetch('https://fakestoreapi.com/products', {
      next: { revalidate: 3600 } // ISR: Revalidate every hour
    });
    
    if (!res.ok) throw new Error('Failed to fetch products');
    
    const data = await res.json();
    
    return data.map((product: any, index: number) => ({
      id: product.id,
      title: product.title,
      price: product.price.toFixed(2),
      category: product.category,
      description: product.description,
      image: product.image, // Using API images directly
      rating: product.rating
    }));
    
  } catch (error) {
    console.error('Error fetching products:', error);
    
    // Fallback: Return empty array or minimal data
    // DON'T create local images - just handle gracefully
    return [
      {
        id: 1,
        title: "Fallback Product 1",
        price: "49.99",
        category: "clothing",
        description: "Premium handcrafted item from our collection.",
        image: "https://via.placeholder.com/300x300?text=Product+1"
      },
      {
        id: 2,
        title: "Fallback Product 2",
        price: "79.99",
        category: "jewelery",
        description: "Artisanal crafted jewelry piece.",
        image: "https://via.placeholder.com/300x300?text=Product+2"
      },
      
    ];
  }
}