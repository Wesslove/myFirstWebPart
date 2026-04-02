import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  type IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';


import * as strings from 'HelloSharePointWebPartStrings';
import HelloSharePoint from './components/HelloSharePoint';
import { IHelloSharePointProps } from './components/IHelloSharePointProps';

export interface IHelloSharePointWebPartProps {
  description: string;
}

export default class HelloSharePointWebPart extends BaseClientSideWebPart<IHelloSharePointWebPartProps> {

  public render(): void {
    const element: React.ReactElement<IHelloSharePointProps> = React.createElement(
      HelloSharePoint,
      {
        description: this.properties.description,
        context: this.context  // ← on passe le contexte SharePoint en props
      }
    );

    ReactDom.render(element, this.domElement);
  }

  protected onInit(): Promise<void> {
    return super.onInit().then(_ => {
      // On peut faire des initialisations ici si besoin
    }); 
  }


  protected onDispose(): void {
    ReactDom.unmountComponentAtNode(this.domElement);
  }

  protected get dataVersion(): Version {
    return Version.parse('1.0');
  }

  protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    return {
      pages: [
        {
          header: {
            description: strings.PropertyPaneDescription
          },
          groups: [
            {
              groupName: strings.BasicGroupName,
              groupFields: [
                PropertyPaneTextField('description', {
                  label: strings.DescriptionFieldLabel
                })
              ]
            }
          ]
        }
      ]
    };
  }
}
