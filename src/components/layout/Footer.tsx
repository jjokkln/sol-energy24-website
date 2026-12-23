import { FooterUI } from './FooterUI';
import { SITE } from '@/config/site';

export function Footer() {
    return (
        <FooterUI
            kontakt={{
                email: SITE.email,
                phone: SITE.telefon,
                phoneHref: SITE.telefonHref,
                street: SITE.strasse,
                city: `${SITE.plz} ${SITE.ort}`,
            }}
        />
    );
}
