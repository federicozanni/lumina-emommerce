import React from 'react';

export const About: React.FC = () => {
  return (
    <section className="about">
      <div className="about__container">
        <div className="about__header">
          <span className="about__badge">Sobre Nosotros</span>
          <h2 className="about__title">Nuestra Historia</h2>
        </div>
        <div className="about__content">
          <div className="about__text">
            <p>
              En LUMINA, creemos que la elegancia minimalista es el lenguaje universal del diseño contemporáneo.
              Desde nuestros inicios, nos hemos dedicado a curar productos que combinan funcionalidad,
              estética y sostenibilidad.
            </p>
            <p>
              Cada pieza que seleccionamos ha sido cuidadosamente evaluada por nuestros expertos en diseño,
              asegurando que cada detalle refleje la calidad y el compromiso que ofrecemos a nuestros clientes.
            </p>
            <p>
              Nuestra misión es simple: elevar el estándar de productos de diseño en el mundo digital,
              creando experiencias que inspiran y que perduran.
            </p>
          </div>
          <div className="about__values">
            <div className="about__value">
              <svg
                width="40"
                height="40"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              <h3>Calidad</h3>
              <p>Productos de la más alta calidad</p>
            </div>
            <div className="about__value">
              <svg
                width="40"
                height="40"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              <h3>Diseño</h3>
              <p>Estética minimalista y moderna</p>
            </div>
            <div className="about__value">
              <svg
                width="40"
                height="40"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              <h3>Sostenibilidad</h3>
              <p>Compromiso con el medio ambiente</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
