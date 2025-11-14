import { newSpecPage } from '@stencil/core/testing';
import { DocumentItem } from '../document-item';

describe('document-item', () => {
  it('renders', async () => {
    const page = await newSpecPage({
      components: [DocumentItem],
      html: `<document-item></document-item>`,
    });
    expect(page.root).toEqualHtml(`
      <document-item>
        <mock:shadow-root>
          <slot></slot>
        </mock:shadow-root>
      </document-item>
    `);
  });
});
