import { CookieSettingsButton } from "@/components/consent-banner";
import type { BookLocale } from "./books";
import styles from "./page.module.css";

import { storeSocials } from "./store-socials";

export function StoreFooter({locale}:{locale:BookLocale}) {
  const en=locale==="en";
  const home=en?"/libros/en/":"/libros/";
  return (
    <footer className={styles.storeFooter}>
      <nav className={styles.footerSocials} aria-label={en?"Social media":"Redes sociales"}>
        {storeSocials.map(({name,href,icon})=><a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={name}>{icon}</a>)}
      </nav>
      <nav className={styles.footerLinks} aria-label={en?"Information":"Información"}>
        <a href={home}>{en?"Books":"Libros"}</a>
        <a href={`${home}#author-heading`}>{en?"About me":"Sobre mí"}</a>
        <a href="https://shop.greddys.com/contact">{en?"Contact":"Contacto"}</a>
        <a href="/">{en?"Portfolio":"Portafolio"}</a>
        <a href="https://shop.greddys.com/pages/privacy-policy">{en?"Privacy policy":"Política de privacidad"}</a>
        <CookieSettingsButton className={styles.cookieSettingsLink} />
      </nav>
      <p className={styles.footerCopyright}>© 2026 By Greddys Martinez</p>
      <p className={styles.amazonTrademark}>{en?"Amazon and the Amazon logo are trademarks of Amazon.com, Inc. or its affiliates.":"Amazon y el logotipo de Amazon son marcas comerciales de Amazon.com, Inc. o de sus filiales."}</p>
    </footer>
  );
}
