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

  it('renders header and options', async () => {
    const page = await newSpecPage({
      components: [DocumentsList],
      html: `<documents-list></documents-list>`,
    });
    expect(page.root.shadowRoot.querySelector('h2')?.textContent).toBe('Documents');
    expect(page.root.shadowRoot.querySelector('.DocumentList__Options__Sorting__Label')?.textContent).toContain('Sort by:');
    expect(page.root.shadowRoot.querySelector('.DocumentList__Options__SortBy__Select')).toBeTruthy();
    expect(page.root.shadowRoot.querySelectorAll('.ActionableButton').length).toBe(2);
  });

  it('shows document items and new document button', async () => {
    const documents = JSON.stringify([
      { id: '1', title: 'Doc 1', contributors: [], attachments: [], createdAt: '2024-01-01', version: 1 },
      { id: '2', title: 'Doc 2', contributors: [], attachments: [], createdAt: '2024-01-02', version: 2 },
    ]);
    const page = await newSpecPage({
      components: [DocumentsList],
      html: `<documents-list documents='${documents}'></documents-list>`,
    });
    const items = page.root.shadowRoot.querySelectorAll('document-item');
    expect(items.length).toBe(3); // 2 docs + 1 new document
    expect(items[0].getAttribute('documentitemcategory')).toBe('Document');
    expect(items[2].getAttribute('documentitemcategory')).toBe('NewDocument');
  });

  it('shows form when new document button clicked', async () => {
    const page = await newSpecPage({
      components: [DocumentsList],
      html: `<documents-list></documents-list>`,
    });
    const newDocBtn = page.root.shadowRoot.querySelector('document-item[documentitemcategory="NewDocument"]');
    expect(newDocBtn).toBeTruthy();
    newDocBtn.dispatchEvent(new CustomEvent('clickbutton', { bubbles: true }));
    await page.waitForChanges();
    expect(page.root.shadowRoot.querySelector('.DocumentList__DocumentForm--visible')).toBeTruthy();
    expect(page.root.shadowRoot.querySelector('.DocumentList__DocumentForm--hidden')).toBeFalsy();
  });

  it('changes sortBy when select is changed', async () => {
    const page = await newSpecPage({
      components: [DocumentsList],
      html: `<documents-list></documents-list>`,
    });
    const select = page.root.shadowRoot.querySelector('.DocumentList__Options__SortBy__Select') as HTMLSelectElement;
    select.value = 'CreatedAt';
    select.dispatchEvent(new Event('change'));
    await page.waitForChanges();
    expect((page.rootInstance as any).sortBy).toBe('CreatedAt');
  });

  it('changes layout when layout button is clicked', async () => {
    const page = await newSpecPage({
      components: [DocumentsList],
      html: `<documents-list></documents-list>`,
    });
    const buttons = page.root.shadowRoot.querySelectorAll('.ActionableButton');
    buttons[1].dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await page.waitForChanges();
    expect((page.rootInstance as any).layout).toBe('Grid');
    expect((page.rootInstance as any).layoutString).toBe('grid');
  });
});
