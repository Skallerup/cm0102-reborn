// Et nedbrud i et skærmbillede giver ikke længere en blank side: en besked med "Genindlæs", og fejlen sendes til admin.
// (5/12) "Genindlæs" gemmer først (autogem, højst 5 s) – ikke midt i en Continue-kørsel (en halvt regnet dag må ikke gemmes).
import { Component, type ErrorInfo, type ReactNode } from 'react';
import { t } from '../i18n';
import { reportError } from '../online/errors';
import { allowSelfReload } from '../online/newGameTrace';
import { continueRunning } from '../online/continueTrace';
import { SendToDev } from './SendToDev';

export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(error: Error, info: ErrorInfo) { reportError(error, info.componentStack ?? undefined); }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="crash-box">
        <h2>{t('crash.title')}</h2>
        <p>{t('crash.text')}</p>
        <button className="primary" onClick={() => { allowSelfReload('crashButton', true); void saveThenReload(); }}>{t('crash.reload')}</button>
        <div style={{ marginTop: 14 }}><SendToDev compact /></div>
      </div>
    );
  }
}

async function saveThenReload(): Promise<void> {
  if (!continueRunning()) {
    try {
      const { flushAutosave } = await import('../game/save');
      await Promise.race([flushAutosave(), new Promise((r) => setTimeout(r, 5000))]);
    } catch { /* spillet kan ikke gemmes – genindlæs alligevel */ }
  }
  try { sessionStorage.setItem('cm-selfreload', `crashButton@${Date.now()}`); } catch { /* privat */ }
  location.reload();
}
