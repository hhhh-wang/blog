import React, {useState} from 'react'
import Translate, {translate} from '@docusaurus/Translate'
import styles from './styles.module.css'

type Props = {
  onReload: () => void
}

export default function PwaReloadPopup({onReload}: Props): JSX.Element | false {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) {
    return false
  }

  return (
    <div className={styles.popup} role="status">
      <div className={styles.copy}>
        <span className={styles.dot} aria-hidden="true" />
        <Translate
          id="theme.PwaReloadPopup.info"
          description="The text for PWA reload popup">
          New version available
        </Translate>
      </div>
      <div className={styles.actions}>
        <button
          className={styles.refreshButton}
          type="button"
          onClick={() => {
            setIsVisible(false)
            onReload()
          }}>
          <Translate
            id="theme.PwaReloadPopup.refreshButtonText"
            description="The text for PWA reload button">
            Refresh
          </Translate>
        </button>
        <button
          aria-label={translate({
            id: 'theme.PwaReloadPopup.closeButtonAriaLabel',
            message: 'Close',
            description: 'The ARIA label for close button of PWA reload popup',
          })}
          className={styles.closeButton}
          type="button"
          onClick={() => setIsVisible(false)}>
          <span aria-hidden="true">×</span>
        </button>
      </div>
    </div>
  )
}
