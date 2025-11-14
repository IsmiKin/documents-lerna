import { Component, Host, h, Prop } from '@stencil/core';
import type { Contributor } from '@workspace/shared-lib/types/Document'
import type { DocumentItem as DocumentItemType } from '../../types/document.ts';

@Component({
  tag: 'document-item',
  styleUrl: 'document-item.scss',
  shadow: true,
})
export class DocumentItem {
  /**
   * Documents item to display
   */
  @Prop() documentProp: DocumentItemType;

  render(): HTMLElement {
    return (
      <Host>
        <div key={this.documentProp.ID} class="DocumentItem">
          <span class="DocumentItem__Title">
            {this.documentProp.Title}
          </span>
          <span class="DocumentItem__Version">
            {this.documentProp.Version}
          </span>
          <span>
            {this.documentProp.Contributors.map((contributor: Contributor) => (
              <span key={contributor.Name}>{contributor.Name}</span>
            ))}
          </span>
        </div>
      </Host>
    );
  }
}
