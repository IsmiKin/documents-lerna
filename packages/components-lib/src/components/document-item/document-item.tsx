import { Component, Host, h, Prop, State, Watch } from '@stencil/core';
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

  /**
   * Layout type
   */
  @Prop() layout: string = 'list';

  @Watch('layout')
  layoutChanged(newValue: string) {
    this.layoutString = newValue;
  }

  /**
   * Inner state current layout type as string
   */

  @State() layoutString: string = 'list';

  render(): HTMLElement {
    return (
      <Host>
        <div key={this.documentProp.ID} class={`DocumentItem DocumentItem--${this.layoutString}`}>
          <span class={`DocumentItem__Container1 DocumentItem__Container1--${this.layoutString}`}>
            <span class="DocumentItem__Container1__Title">
              {this.documentProp.Title}
            </span>
            <span class="DocumentItem__Container1__Version">
              {this.documentProp.Version}
            </span>
          </span>
          <span class={`DocumentItem__Container2 DocumentItem__Container2--${this.layoutString}`}>
            <span class="DocumentItem__Container2__Contributors">
              {this.documentProp.Contributors.map((contributor: Contributor) => (
                <span key={contributor.Name}>{contributor.Name}</span>
              ))}
            </span>
          </span>
          <span class={`DocumentItem__Container3 DocumentItem__Container3--${this.layoutString}`}>
            <span class="DocumentItem__Container3__Attachments">
              {this.documentProp.Attachments.map((attachment: string, index: number) => (
                <span key={index.toString()}>{attachment}</span>
              ))}
            </span>
          </span>
        </div>
      </Host>
    );
  }
}
