import { newSpecPage } from '@stencil/core/testing';
import { DocumentsList } from '../documents-list';

describe('documents-list', () => {
  it('renders', async () => {
    const page = await newSpecPage({
      components: [DocumentsList],
      html: `<documents-list></documents-list>`,
    });
    expect(page.root.shadowRoot.querySelector('h2')).toBeTruthy();
    expect(page.root.shadowRoot.querySelector('.DocumentList')).toBeTruthy();
    expect(page.root.shadowRoot.querySelector('doc-form')).toBeTruthy();
  });
});
