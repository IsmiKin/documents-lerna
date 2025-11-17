import { newSpecPage } from '@stencil/core/testing';
import { DocumentItem } from '../document-item';
import { DocumentItemCategory } from '../../constants/DocumentItemCategory';

describe('document-item', () => {
  it('renders', async () => {
    const page = await newSpecPage({
      components: [DocumentItem],
      html: `<document-item></document-item>`,
    });
    expect(page.root.shadowRoot.querySelector('.DocumentItem')).toBeTruthy();
  });

  const mockDocument = {
    ID: 'doc1',
    Title: 'Test Document',
    Version: 'v1.0',
    Contributors: [
      { Name: 'Alice' },
      { Name: 'Bob' }
    ],
    Attachments: ['file1.pdf', 'file2.docx']
  };

  describe('document-item', () => {
    it('renders with default state', async () => {
      const page = await newSpecPage({
        components: [DocumentItem],
        html: `<document-item></document-item>`,
      });
      expect(page.root.shadowRoot.querySelector('.DocumentItem')).toBeTruthy();
    });

    it('renders new document button when category is NewDocument', async () => {
      const page = await newSpecPage({
        components: [DocumentItem],
        html: `<document-item document-item-category="${DocumentItemCategory.NewDocument}"></document-item>`,
      });
      expect(page.root.shadowRoot.innerHTML).toContain('+ Add Document');
      expect(page.root.shadowRoot.querySelector('.DocumentItem__NewDocument').className).not.toContain('--hidden');
    });

    it('hides new document button when category is Document', async () => {
      const page = await newSpecPage({
        components: [DocumentItem],
        html: `<document-item document-item-category="${DocumentItemCategory.Document}"></document-item>`,
      });
      expect(page.root.shadowRoot.querySelector('.DocumentItem__NewDocument').className).toContain('--hidden');
    });

    it('renders document details when category is Document', async () => {
      const page = await newSpecPage({
        components: [DocumentItem],
        html: `<document-item document-item-category="${DocumentItemCategory.Document}"></document-item>`,
      });
      page.rootInstance.documentProp = mockDocument;
      page.rootInstance.layout = 'list';
      await page.waitForChanges();

      expect(page.root.shadowRoot.textContent).toContain('Test Document');
      expect(page.root.shadowRoot.textContent).toContain('v1.0');
      expect(page.root.shadowRoot.textContent).toContain('Alice');
      expect(page.root.shadowRoot.textContent).toContain('Bob');
      expect(page.root.shadowRoot.textContent).toContain('file1.pdf');
      expect(page.root.shadowRoot.textContent).toContain('file2.docx');
    });

    it('updates layoutString when layout prop changes', async () => {
      const page = await newSpecPage({
        components: [DocumentItem],
        html: `<document-item document-item-category="${DocumentItemCategory.Document}" layout="list"></document-item>`,
      });
      page.rootInstance.documentProp = mockDocument;
      await page.waitForChanges();

      expect(page.rootInstance.layoutString).toBe('list');
      page.root.layout = 'grid';
      await page.waitForChanges();
      expect(page.rootInstance.layoutString).toBe('grid');
      expect(page.root.shadowRoot.querySelector('.DocumentItem').className).toContain('DocumentItem--grid');
    });

    it('emits clickbutton event when add document button is clicked', async () => {
      const page = await newSpecPage({
        components: [DocumentItem],
        html: `<document-item document-item-category="${DocumentItemCategory.NewDocument}"></document-item>`,
      });
      const spy = jest.fn();
      page.root.addEventListener('clickbutton', spy);
      const button = page.root.shadowRoot.querySelector('.ActionableButton') as HTMLButtonElement;
      button.click();
      expect(spy).toHaveBeenCalled();
    });
  });
});
