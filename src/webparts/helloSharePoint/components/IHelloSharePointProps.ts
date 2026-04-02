import { WebPartContext } from '@microsoft/sp-webpart-base'

export interface IHelloSharePointProps {
  description: string
  context: WebPartContext  // ← on ajoute le contexte SharePoint
}