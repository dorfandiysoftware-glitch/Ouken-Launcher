import { PxIcon } from './PxIcon'
import { openCatalogHome, useHubTab } from './playhub/hubTab'
import { useT } from '../i18n'

/** Вкладки хаба в верхней полосе: библиотека (во что играть) и ресурсы (каталог). */
/** libLabel — «Мои сборки» в раскладке «Классика», где так же назван пункт панели. */
export function HubTopTabs({ libLabel }: { libLabel?: string }) {
  const t = useT()
  const all = useHubTab((s) => s.all)
  const setAll = useHubTab((s) => s.setAll)
  const go = (v: boolean) => {
    if (v === all) return
    if (v) openCatalogHome()
    else setAll(v)
    const c = document.querySelector('.content')
    if (c) c.scrollTop = 0
  }
  return (
    <div className="tb-tabs" role="tablist" aria-label={t('Во что играем')}>
      <button role="tab" aria-selected={!all} className={'btn md tb-tab ' + (!all ? 'primary on' : 'secondary')} data-sound="nav" data-track="hub_tab_library" onClick={() => go(false)}>
        <PxIcon name="book" size={26} /> {libLabel ?? t('Библиотека')}
      </button>
      <button role="tab" aria-selected={all} className={'btn md tb-tab ' + (all ? 'primary on' : 'secondary')} data-sound="nav" data-track="hub_tab_resources" onClick={() => go(true)}>
        <PxIcon name="book" size={30} /> {t('Каталог')}
      </button>
    </div>
  )
}
