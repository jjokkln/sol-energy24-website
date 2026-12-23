/** Läuft einmal beim Start des Servers: sendet liegen gebliebene Anfragen nach, danach jede Minute. */
export async function register() {
    if (process.env.NEXT_RUNTIME !== 'nodejs') return;
    const { nachsenden } = await import('./lib/mail/melden');
    setTimeout(nachsenden, 5_000).unref();
    setInterval(nachsenden, 60_000).unref();
}
