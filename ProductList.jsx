import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice.jsx';

const photo = (id, width = 700) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

export const plants = [
  { id: 1, name: 'Monstera Deliciosa', category: 'Plantas de interior', price: 32, image: photo('photo-1501004318641-b39e6451bec6'), description: 'Hojas tropicales grandes que aportan personalidad.' },
  { id: 2, name: 'Lirio de la Paz', category: 'Plantas de interior', price: 24, image: photo('photo-1416879595882-3373a0480b5b'), description: 'Follaje elegante para rincones con luz indirecta.' },
  { id: 3, name: 'Pothos Dorado', category: 'Plantas de interior', price: 18, image: photo('photo-1485955900006-10f4d324d411'), description: 'Planta colgante resistente y fácil de cuidar.' },
  { id: 4, name: 'Sansevieria', category: 'Plantas de interior', price: 26, image: photo('photo-1497250681960-ef046c08a56e'), description: 'Hojas verticales ideales para espacios modernos.' },
  { id: 5, name: 'Ficus Elástica', category: 'Plantas de interior', price: 35, image: photo('photo-1509423350716-97f9360b4e09'), description: 'Hojas brillantes y porte escultural.' },
  { id: 6, name: 'Calathea', category: 'Plantas de interior', price: 29, image: photo('photo-1525498128493-380d1990a112'), description: 'Follaje decorativo con patrones sorprendentes.' },
  { id: 7, name: 'Lavanda', category: 'Plantas aromáticas', price: 16, image: photo('photo-1490750967868-88aa4486c946'), description: 'Aroma suave y flores de tonos violetas.' },
  { id: 8, name: 'Romero', category: 'Plantas aromáticas', price: 14, image: photo('photo-1463320726281-696a485928c7'), description: 'Aromática mediterránea para tu cocina.' },
  { id: 9, name: 'Albahaca', category: 'Plantas aromáticas', price: 12, image: photo('photo-1466692476868-aef1dfb1e735'), description: 'Hojas frescas perfectas para tus recetas.' },
  { id: 10, name: 'Menta', category: 'Plantas aromáticas', price: 13, image: photo('photo-1459156212016-c812468e2115'), description: 'Aroma refrescante para bebidas y postres.' },
  { id: 11, name: 'Tomillo', category: 'Plantas aromáticas', price: 11, image: photo('photo-1472396961693-142e6e269027'), description: 'Pequeñas hojas con un perfume delicioso.' },
  { id: 12, name: 'Salvia', category: 'Plantas aromáticas', price: 15, image: photo('photo-1483794344563-d27a8d18014e'), description: 'Planta de aroma intenso y textura aterciopelada.' },
  { id: 13, name: 'Cactus Columnar', category: 'Cactus y suculentas', price: 21, image: photo('photo-1509222796416-4a1fef025e92'), description: 'Un toque desértico de bajo mantenimiento.' },
  { id: 14, name: 'Aloe Vera', category: 'Cactus y suculentas', price: 19, image: photo('photo-1501004318641-b39e6451bec6'), description: 'Suculenta de hojas carnosas y verdes.' },
  { id: 15, name: 'Echeveria', category: 'Cactus y suculentas', price: 17, image: photo('photo-1459156212016-c812468e2115'), description: 'Roseta compacta con formas geométricas.' },
  { id: 16, name: 'Haworthia', category: 'Cactus y suculentas', price: 16, image: photo('photo-1485955900006-10f4d324d411'), description: 'Pequeña suculenta perfecta para escritorios.' },
  { id: 17, name: 'Jade', category: 'Cactus y suculentas', price: 22, image: photo('photo-1416879595882-3373a0480b5b'), description: 'Hojas redondeadas y aspecto de árbol miniatura.' },
  { id: 18, name: 'Cactus Barril', category: 'Cactus y suculentas', price: 23, image: photo('photo-1497250681960-ef046c08a56e'), description: 'Cactus ornamental de forma redondeada.' },
];

const categories = [...new Set(plants.map(plant => plant.category))];

export default function ProductList() {
  const dispatch = useDispatch();
  const items = useSelector(state => state.cart.items);
  const inCart = new Set(items.map(item => item.id));

  return (
    <main className="content catalog-page">
      <header className="section-heading">
        <p className="eyebrow">Elige tu favorita</p>
        <h1>Un mundo de plantas para ti</h1>
        <p>Encuentra la planta perfecta para darle vida a tu espacio.</p>
      </header>
      {categories.map(category => (
        <section className="category-section" key={category}>
          <div className="category-title"><h2>{category}</h2><span>{plants.filter(plant => plant.category === category).length} variedades</span></div>
          <div className="product-grid">
            {plants.filter(plant => plant.category === category).map(plant => (
              <article className="product-card" key={plant.id}>
                <img src={plant.image} alt={plant.name} loading="lazy" />
                <div className="product-details">
                  <h3>{plant.name}</h3>
                  <p>{plant.description}</p>
                  <div className="product-bottom">
                    <strong>${plant.price.toFixed(2)}</strong>
                    <button type="button" className="button button-small" disabled={inCart.has(plant.id)} onClick={() => dispatch(addItem(plant))}>
                      {inCart.has(plant.id) ? '✓ Agregada' : 'Agregar al carrito'}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
