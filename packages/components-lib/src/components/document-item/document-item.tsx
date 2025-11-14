import { Component, Host, h, Prop } from '@stencil/core';
import { DocumentItem } from '../../types/document.ts';

@Component({
  tag: 'document-item',
  styleUrl: 'document-item.scss',
  shadow: true,
})
export class DocumentItemComponent {
  /**
   * Documents item to display
   */
  @Prop() documentProp: DocumentItem;

  render(): HTMLElement {
    return (
      <Host>
        <div key={this.documentProp.ID} class="DocumentItem">

          {this.documentProp.Title} | {this.documentProp.Version} | {this.documentProp.CreatedAt}
        </div>
      </Host>
    );
  }
}
