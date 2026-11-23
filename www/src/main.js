import { Capacitor } from '@capacitor/core';
import { App } from '@capacitor/app';
import { Browser } from '@capacitor/browser';

window.HABITOS_NATIVE = Capacitor.isNativePlatform();

window.habitosOpenOAuth = async (provider, redirectTo, client) => {
  const { data, error } = await client.auth.signInWithOAuth({
    provider,
    options: { redirectTo, skipBrowserRedirect: true }
  });
  if (error) {
    document.getElementById('authMsg').textContent = 'Não foi possível iniciar o login.';
    console.error(error);
    return;
  }
  if (data?.url) await Browser.open({ url: data.url });
};

async function finishOAuth(url) {
  if (!url || !url.startsWith('habitos://login-callback')) return;
  try {
    await Browser.close().catch(() => {});
    const client = window.habitosSupabase;
    if (!client) return;
    const callback = new URL(url);
    const params = new URLSearchParams(callback.hash.slice(1));
    const query = callback.searchParams;
    const errorMessage = params.get('error_description') || query.get('error_description');
    if (errorMessage) throw new Error(errorMessage);

    const access_token = params.get('access_token');
    const refresh_token = params.get('refresh_token');
    if (access_token && refresh_token) {
      const { error } = await client.auth.setSession({ access_token, refresh_token });
      if (error) throw error;
    } else if (query.get('code')) {
      const { error } = await client.auth.exchangeCodeForSession(query.get('code'));
      if (error) throw error;
    } else {
      throw new Error('O retorno do provedor não contém tokens ou código.');
    }
  } catch (error) {
    console.error('OAuth:', error);
    const msg = document.getElementById('authMsg');
    if (msg) msg.textContent = 'Falha ao concluir o login. Tente novamente.';
  }
}

if (Capacitor.isNativePlatform()) {
  App.addListener('appUrlOpen', ({ url }) => finishOAuth(url));
  App.getLaunchUrl().then(({ url }) => finishOAuth(url));
}
