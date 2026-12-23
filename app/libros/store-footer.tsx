import { CookieSettingsButton } from "@/components/consent-banner";
import type { BookLocale } from "./books";
import styles from "./page.module.css";

const socials = [
  { name: "Instagram", href: "https://www.instagram.com/bygreddysmartinez/", icon: (<svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fillRule="evenodd" clipRule="evenodd" d="M4.99525 0H15.0047C17.7635 0 20 2.23604 20 4.99525V15.0047C20 17.7635 17.764 20 15.0047 20H4.99525C2.23645 20 0 17.764 0 15.0047V4.99525C0 2.23645 2.23604 0 4.99525 0ZM2 15.0047C2 16.6592 3.34085 18 4.99525 18H15.0047C16.6592 18 18 16.6591 18 15.0047V4.99525C18 3.34078 16.6591 2 15.0047 2H4.99525C3.34078 2 2 3.34085 2 4.99525V15.0047ZM5 10C5 7.23858 7.23858 5 10 5C12.7614 5 15 7.23858 15 10C15 12.7614 12.7614 15 10 15C7.23858 15 5 12.7614 5 10ZM13 10C13 8.34315 11.6569 7 10 7C8.34315 7 7 8.34315 7 10C7 11.6569 8.34315 13 10 13C11.6569 13 13 11.6569 13 10ZM15 6C15.5523 6 16 5.55228 16 5C16 4.44772 15.5523 4 15 4C14.4477 4 14 4.44772 14 5C14 5.55228 14.4477 6 15 6Z" fill="currentColor"/>
</svg>) },
  { name: "TikTok", href: "https://www.tiktok.com/@rinconcitovzlano", icon: (<svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fillRule="evenodd" clipRule="evenodd" d="M13.7329 0C14.0629 2.83809 15.6469 4.53015 18.401 4.71015V7.90226C16.805 8.05826 15.4069 7.53624 13.7809 6.55221V12.5224C13.7809 20.1067 5.51259 22.4767 2.18848 17.0406C0.0524123 13.5424 1.36045 7.40424 8.21268 7.15823V10.5243C7.69066 10.6083 7.13264 10.7403 6.62263 10.9144C5.09858 11.4304 4.23455 12.3964 4.47456 14.1005C4.93657 17.3646 10.9248 18.3306 10.4267 11.9524V0.00600019H13.7329V0Z" fill="currentColor"/>
</svg>) },
  { name: "Patreon", href: "https://www.patreon.com/c/randomlygreddys", icon: (<svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fillRule="evenodd" clipRule="evenodd" d="M12.6451 1.25C8.92238 1.25 5.89367 4.28754 5.89367 8.0211C5.89367 11.7547 8.92238 14.7718 12.6448 14.7718C16.3672 14.7718 19.375 11.7434 19.375 8.0211C19.375 4.29881 16.3563 1.25 12.6451 1.25Z" fill="currentColor"/>
<path fillRule="evenodd" clipRule="evenodd" d="M0.625 19.286H3.92132V1.25H0.625V19.286Z" fill="currentColor"/>
</svg>) },
  { name: "YouTube", href: "https://www.youtube.com/channel/UCeySQySB4kKVkWFuor0vP1Q", icon: (<svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M16.7183 3.125H3.28167C1.4725 3.125 0 4.59833 0 6.4075V14.0083C0 15.8183 1.4725 17.2917 3.28167 17.2917H16.7192C18.5275 17.2917 20 15.8183 20 14.0083V6.4075C20 4.59833 18.5275 3.125 16.7183 3.125ZM13.7817 10.2342L8.14083 13.8433C8.0725 13.8867 7.99417 13.9092 7.91667 13.9092C7.8475 13.9092 7.77917 13.8917 7.71667 13.8575C7.58333 13.785 7.5 13.6442 7.5 13.4925V6.27417C7.5 6.12083 7.58333 5.98083 7.71667 5.9075C7.85083 5.835 8.01333 5.84083 8.14167 5.9225L13.7825 9.5325C13.9025 9.60917 13.975 9.74083 13.975 9.88333C13.9742 10.0258 13.9017 10.1575 13.7817 10.2342Z" fill="currentColor"/>
</svg>) },
];

export function StoreFooter({locale}:{locale:BookLocale}) {
  const en=locale==="en";
  const home=en?"/libros/en/":"/libros/";
  return (
    <footer className={styles.storeFooter}>
      <nav className={styles.footerSocials} aria-label={en?"Social media":"Redes sociales"}>
        {socials.map(({name,href,icon})=><a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={name}>{icon}</a>)}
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
