import { Component, Host, h } from '@stencil/core';

@Component({
  tag: 'document-item',
  styleUrl: 'document-item.scss',
  shadow: true,
})
export class DocumentItem {
  /**
   * Documents item to display
   */
  @Prop() document: Document = null;

  /**
   * Inner state of document
   */

  render() {
    return (
      <Host>
        <li key={document.ID}>{document.Title} | {document.Version} | {document.CreatedAt.toISOString()}</li>
      </Host>
    );
  }
}
