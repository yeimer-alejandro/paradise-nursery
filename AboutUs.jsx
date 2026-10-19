import React from 'react';

export default function AboutUs() {
  return (
    <main className="content about-page">
      <div className="about-photo" role="img" aria-label="Plantas verdes en un vivero" />
      <section className="about-copy">
        <p className="eyebrow">Nuestra historia</p>
        <h1>Un rincón verde para cada hogar.</h1>
        <p>En Paradise Nursery creemos que una planta puede transformar cualquier espacio. Seleccionamos plantas de interior y exterior para ayudarte a crear ambientes más frescos, acogedores y llenos de vida.</p>
        <p>Queremos que elegir tus plantas sea fácil y agradable. Por eso encontrarás variedades para distintos niveles de experiencia, con información clara y precios transparentes.</p>
        <div className="about-values">
          <div><strong>18</strong><span>Plantas para descubrir</span></div>
          <div><strong>3</strong><span>Categorías verdes</span></div>
          <div><strong>100%</strong><span>Amor por las plantas</span></div>
        </div>
      </section>
    </main>
  );
}
