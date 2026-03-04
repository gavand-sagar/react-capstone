import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { setTokenGetter, setOnUnauthorized } from './api';
import './index.css';
import { App } from './app/App';

const TOKEN_KEY = 'todo_app_token';
const USER_KEY = 'todo_app_user';

setTokenGetter(() => sessionStorage.getItem(TOKEN_KEY));
setOnUnauthorized(() => {
  sessionStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(USER_KEY);
  window.location.href = '/login';
});

async function bootstrap() {
  if (import.meta.env.DEV && import.meta.env.VITE_MSW !== 'false') {
    const { worker } = await import('./mocks/browser');
    await worker.start({ onUnhandledRequest: 'bypass', quiet: true });
  }
  const root = document.getElementById('root');
  if (!root) return;
  createRoot(root).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}

bootstrap();
