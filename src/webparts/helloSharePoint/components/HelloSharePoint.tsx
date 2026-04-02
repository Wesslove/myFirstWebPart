import * as React from 'react'
import { useState, useEffect } from 'react'
import styles from './HelloSharePoint.module.scss'
import type { IHelloSharePointProps } from './IHelloSharePointProps'

const HelloSharePoint: React.FC<IHelloSharePointProps> = ({ description, context }) => {

  // ── State ──────────────────────────────────────────────────
  const [userName, setUserName] = useState<string>('...')
  const [siteTitle, setSiteTitle] = useState<string>('...')

  // ── Effet — récupère les infos au chargement ───────────────
  useEffect(() => {

    // Nom de l'utilisateur connecté
    // context.pageContext.user contient les infos de l'utilisateur
    const displayName = context.pageContext.user.displayName
    setUserName(displayName)

    // Titre du site SharePoint actuel
    const title = context.pageContext.web.title
    setSiteTitle(title)

  }, []) // ← [] = s'exécute une seule fois au montage

  // ── Rendu ──────────────────────────────────────────────────
  return (
    <section className={styles.helloSharePoint}>

      <div className={styles.welcome}>
        <h2>👋 Bonjour, {userName} !</h2>
        <p>Tu es sur le site : <strong>{siteTitle}</strong></p>
        <p>Description du WebPart : <strong>{description}</strong></p>
      </div>

      <div className={styles.infos}>
        <h3>Informations du contexte SharePoint</h3>
        <ul>
          <li>Utilisateur : {context.pageContext.user.email}</li>
          <li>URL du site : {context.pageContext.web.absoluteUrl}</li>
          <li>Langue : {context.pageContext.web.language}</li>
        </ul>
      </div>

    </section>
  )
}

export default HelloSharePoint