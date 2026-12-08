import type { Language } from '../../lib/language'

// English matches the static parallax bundle exactly. Spanish uses the existing
// brand translations of those same lines so /es stays one language per page.
export type ParallaxCopy = {
    wordmarkLabel: string
    contact: string
    close: string
    coverBefore: string
    coverAccent: string
    coverAfter: string
    restosLead: string
    restosBody: string
    tipLead: string
    tipBody: string
    miseLead: string
    miseBody: string
    finaleTitle: string
    finaleBefore: string
    finaleAccent: string
    dialogTitle: string
    dialogBody: string
    alts: {
        cover: string
        restos: string
        tiptrack: string
        mise: string
        finale: string
    }
}

export const parallaxCopy: Record<Language, ParallaxCopy> = {
    en: {
        wordmarkLabel: 'Sebiche home',
        contact: 'Contact',
        close: 'Close',
        coverBefore: 'Your restaurant,',
        coverAccent: 'connected',
        coverAfter: 'end to end.',
        restosLead: 'The ticket fires once.',
        restosBody: 'The order goes from the counter to the right station without anyone typing it again.',
        tipLead: 'You know where the driver is.',
        tipBody: 'Every delivery, its cash and its tip are on record before you close the night.',
        miseLead: 'No surprise 86s.',
        miseBody: 'You see what’s running low and what’s about to expire before service, not halfway through it.',
        finaleTitle: 'Paper tickets got you this far.',
        finaleBefore: 'Now give your line',
        finaleAccent: 'a real system.',
        dialogTitle: 'Start a conversation',
        dialogBody: 'Tell us how your restaurant runs and we’ll tell you honestly whether one of our products fits.',
        alts: {
            cover: 'A restaurant kitchen pass with three paper order tickets on the rail',
            restos: 'A line cook plating at the kitchen pass behind the counter',
            tiptrack: 'A restaurant back door at night with a delivery scooter at the curb',
            mise: 'A walk-in cooler with shelves of labeled containers and fresh produce',
            finale: 'A service bell on an empty kitchen pass with steam rising behind stacked plates',
        },
    },
    es: {
        wordmarkLabel: 'Inicio de Sebiche',
        contact: 'Contacto',
        close: 'Cerrar',
        coverBefore: 'Tu restaurante,',
        coverAccent: 'conectado',
        coverAfter: 'de punta a punta.',
        restosLead: 'La comanda sale una vez.',
        restosBody: 'El pedido va del mostrador a la estación correcta sin que nadie lo vuelva a escribir.',
        tipLead: 'Sabes dónde va el repartidor.',
        tipBody: 'Cada entrega, su efectivo y su propina quedan registrados antes de cerrar la noche.',
        miseLead: 'Sin 86 sorpresa.',
        miseBody: 'Ves qué se está acabando y qué está por vencer antes del servicio, no a la mitad.',
        finaleTitle: 'Las comandas de papel te trajeron hasta aquí.',
        finaleBefore: 'Ahora dale a tu línea',
        finaleAccent: 'un sistema de verdad.',
        dialogTitle: 'Iniciar una conversación',
        dialogBody: 'Cuéntanos cómo trabaja tu restaurante y te diremos con honestidad si alguno de nuestros productos te sirve.',
        alts: {
            cover: 'El pase de una cocina de restaurante con tres comandas de papel en el riel',
            restos: 'Un cocinero emplatando en el pase, detrás del mostrador',
            tiptrack: 'La puerta trasera de un restaurante de noche, con una moto de reparto en la banqueta',
            mise: 'Una cámara fría con estantes de recipientes etiquetados y producto fresco',
            finale: 'Un timbre de servicio en un pase de cocina vacío, con vapor detrás de los platos apilados',
        },
    },
}
