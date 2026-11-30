// CM 01/02 "Current/Proposed Transfer Regulations" (new_transfer_rule_screens.cpp, 0x77b850 – åbnes med "Details" på nyheden 0xfc1):
// titlen 0xa653fc/0xa6541c efter nyhedens param0, fanerne Overview / Transfer Windows / Young Players / Contract Protection og fanens tekst
// (Overview: 0xa65188 gældende / 0xa65020 foreslåede; Transfer Windows: 0xa64b24 (engelsk – "who's") ; Young Players 0xa64e30; Contract Protection 0xa64c24).
import { t } from '../../i18n';
import { ButtonRow, type Item } from '../classic';
import { Tabs } from '../components';
import { useGame, useNav, useRouteState } from '../core';
import { isRetro } from '../theme';
import { Head } from './common';

const TABS = [['ov', 'cmfifa.tab.overview'], ['win', 'cmfifa.tab.windows'], ['young', 'cmfifa.tab.young'], ['prot', 'cmfifa.tab.protection']] as const;
type Tab = (typeof TABS)[number][0];

/** fanens tekst (0x77ba30–0x77ba7e) */
export function transferRulesText(tab: Tab, current: boolean): string {
  if (tab === 'ov') return t(current ? 'cmfifa.ov.current' : 'cmfifa.ov.proposed');
  if (tab === 'win') return t('cmfifa.windows');
  if (tab === 'young') return t('cmfifa.young');
  return t('cmfifa.protection');
}

export function TransferRules() {
  const g = useGame()!;
  const { route } = useNav();
  const current = route.state?.cur !== 0;
  const [tab, setTab] = useRouteState<Tab>('frTab', 'ov');
  const title = t(current ? 'cmfifa.current' : 'cmfifa.proposed');
  const text = transferRulesText(tab, current);
  if (isRetro()) {
    const club = g.clubs[g.userClub];
    const items: Item[] = TABS.map(([k, key]) => ({ key: k, label: t(key), on: tab === k, onClick: () => setTab(k) }));
    return (
      <div className="cx-fifa">
        <Head title={club?.name ?? title} club={g.userClub || undefined} />
        <div className="cx-subtitle">{title}</div>
        <ButtonRow items={items} className="cx-tabrow" />
        <div className="cx-fifa-text">{text}</div>
      </div>
    );
  }
  return (
    <div>
      <Head title={title} />
      <Tabs tabs={TABS.map(([k, key]) => [k, t(key)] as [string, string])} value={tab} onChange={(v) => setTab(v as Tab)} />
      <div className="card" style={{ whiteSpace: 'pre-line', lineHeight: 1.5 }}>{text}</div>
    </div>
  );
}
