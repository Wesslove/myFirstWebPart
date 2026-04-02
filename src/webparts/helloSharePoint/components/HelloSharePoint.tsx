import * as React from 'react'
import styles from './HelloSharePoint.module.scss'
import type { IHelloSharePointProps } from './IHelloSharePointProps'

const HelloSharePoint: React.FC<IHelloSharePointProps> = ({ description, context }) => {

  const user = context.pageContext.user
  const site = context.pageContext.web

  return (
    <section className={styles.helloSharePoint}>
      <h2>👋 Bonjour, {user.displayName} !</h2>
      <p>Site : <strong>{site.title}</strong></p>
      <p>Email : {user.loginName}</p>
      <p>URL : {site.absoluteUrl}</p>
      <p>Description : {description}</p>
    </section>
  )
}

export default HelloSharePoint