"use client";

import { useEffect, useState } from "react";
import { getBookLink, getBrowserMarket, markets, primaryMarkets, type Book, type MarketCode } from "./books";
import styles from "./page.module.css";

const otherMarkets = (Object.keys(markets) as MarketCode[]).filter(
  (country) => country !== "US" && country !== "ES",
);

export function MarketChooser({ book }: { book: Book }) {
  const [suggested, setSuggested] = useState<MarketCode | null>(null);
  useEffect(() => {
    const country = getBrowserMarket(navigator.language);
    if (country && book.markets.includes(country)) setSuggested(country);
  }, [book.markets]);

  const recommendation = suggested ? getBookLink(book, suggested) : null;
  function marketLink(country: MarketCode) {
    const { label, url } = getBookLink(book, country);
    return <a href={url} aria-label={`${label}: ${book.title}`}>{label}</a>;
  }

  return (
    <section aria-labelledby="market-heading" className={styles.chooser}>
      <h2 id="market-heading">Elige tu tienda de Amazon</h2>
      <p>Consulta el precio y la entrega para tu dirección en Amazon.</p>
      {recommendation && (
        <p className={styles.recommendation}>
          Sugerencia según la región de tu navegador: <a href={recommendation.url}>{recommendation.label}</a>.
        </p>
      )}
      <ul className={styles.marketList}>
        {primaryMarkets.map((country) => <li key={country}>{marketLink(country)}</li>)}
      </ul>
      {otherMarkets.some((country) => book.markets.includes(country)) && (
        <details className={styles.marketGroup}>
          <summary>Más tiendas con enlace directo</summary>
          <ul className={styles.marketList}>
            {otherMarkets.filter((country) => book.markets.includes(country)).map(
              (country) => <li key={country}>{marketLink(country)}</li>,
            )}
          </ul>
        </details>
      )}
      {otherMarkets.some((country) => !book.markets.includes(country)) && (
        <details className={styles.marketGroup}>
          <summary>Buscar este libro en otros países</summary>
          <p>Estos enlaces buscan la edición por su código de Amazon. No confirman una ficha ni disponibilidad en ese país.</p>
          <ul className={styles.marketList}>
            {otherMarkets.filter((country) => !book.markets.includes(country)).map(
              (country) => <li key={country}>{marketLink(country)}</li>,
            )}
          </ul>
        </details>
      )}
    </section>
  );
}
