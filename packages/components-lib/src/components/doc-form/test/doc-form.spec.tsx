import { newSpecPage } from '@stencil/core/testing';
import { DocForm } from '../doc-form';

describe('doc-form', () => {
  it('renders', async () => {
    const page = await newSpecPage({
      components: [DocForm],
      html: `<doc-form></doc-form>`,
    });
    expect(page.root).toEqualHtml(`
      <doc-form>
        <mock:shadow-root>
          <slot></slot>
        </mock:shadow-root>
      </doc-form>
    `);
  });
});
