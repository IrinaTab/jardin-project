type EventParams = Record<string, EventParamsValue>;

type EventParamsValue = string | number | boolean | undefined | EventParamsValue[] | { [key: string]: EventParamsValue };


/**
 * Отправляет событие в dataLayer — его подхватывает GTM
 * и пересылает в GA4 тегом «Google Аналитика: событие GA4».
 */
export function trackEvent(eventName: string, params: EventParams = {}): void {
    if (typeof window === 'undefined') return;

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
        event: eventName,
        ...params,
    });

    if (import.meta.env.DEV) {
        console.log(`[analytics] ${eventName}`, params);
    }
}
