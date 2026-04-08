import * as React from 'react' // React est le framework UI
import styles from './HelloSharePoint.module.scss' // CSS modulaires du composant
import type { IHelloSharePointProps } from './IHelloSharePointProps' // type des props (TypeScript)

const HelloSharePoint: React.FC<IHelloSharePointProps> = ({ description, context }) => {
  // Dans SPFx, `context` contient la page + l'utilisateur + le site
  // ici on récupère des raccourcis
  const pageContext = context.pageContext
  const user = pageContext.user
  const web = pageContext.web

  const heure = new Date().getHours()
  let greeting = 'Bonjour'
  if (heure >= 18) {
    greeting = 'Bonsoir'
  } else if (heure < 6) {
    greeting = 'Bonne nuit'
  }


    const hollidayGreetings: { [key: number]: string } = {
    1: 'Bonne année ! 🎉',
    2: 'Joyeuse Saint-Valentin ! ❤️',
    3: 'Joyeuses Pâques ! 🐣',
    4: 'Joyeux Halloween ! 🎃',
    5: 'Joyeux Noël ! 🎄'
  }
   
  const today = new Date()
  const month = today.getMonth() + 1 // Les mois sont indexés à partir de 0
  const day = today.getDate()

  // On affiche les vœux de vacances si c'est le jour correspondant
  if (month === 1 && day === 1) {
    greeting = hollidayGreetings[1]
  }
  else if (month === 2 && day === 14) {
    greeting = hollidayGreetings[2]
  }
  else if (month === 3 && day === 17) {
    greeting = hollidayGreetings[3]
  }
  else if (month === 10 && day === 31) {
    greeting = hollidayGreetings[4]
  }
  else if (month === 12 && day === 25) {
    greeting = hollidayGreetings[5]
  }

  // Rend l'UI directement à partir des données dans context (sans useState/useEffect)
  // car ces valeurs sont déjà disponibles dès le rendu initial.
  return (
    <section className={styles.helloSharePoint}>
      <div className={styles.welcome}>
        {/* Affiche le nom de l'utilisateur */}
        <h2>👋 {greeting}, {user.displayName} !</h2>

        {/* Affiche le titre du site */}
        <p>Tu es sur le site : <strong>{web.title}</strong></p>

        {/* Affiche la description passée depuis les propriétés du webpart */}
        <p>Description du WebPart : <strong>{description}</strong></p>
      </div>

      <div className={styles.infos}>
        <h3>Informations du contexte SharePoint</h3>
        <ul>
          {/* Affiche l’email de l’utilisateur */}
          <li>Utilisateur : {user.email}</li>
          {/* Affiche l’URL du site */}
          <li>URL du site : {web.absoluteUrl}</li>
          {/* Affiche la langue du site */}
          <li>Langue : {web.language}</li>
        </ul>
      </div>
    </section>
  )
}

export default HelloSharePoint