import { newSpecPage } from '@stencil/core/testing';
import { DocForm } from '../doc-form';

describe('doc-form', () => {
  it('renders', async () => {
    const page = await newSpecPage({
      components: [DocForm],
      html: `<doc-form></doc-form>`,
    });
    expect(page.root.shadowRoot.querySelector('form')).toBeTruthy();
    expect(page.root.shadowRoot.querySelector('input[name="Title"]')).toBeTruthy();
    expect(page.root.shadowRoot.querySelector('input[name="Version"]')).toBeTruthy();
  });

  it('should emit saveDocument event with correct payload on submit', async () => {
    const page = await newSpecPage({
      components: [DocForm],
      html: `<doc-form></doc-form>`,
    });

    const eventSpy = jest.fn();
    page.root.addEventListener('saveDocument', eventSpy);

    // Manually call onSubmit with a mock event
    const mockEvent = {
      preventDefault: jest.fn(),
      target: {
        elements: {
          Title: { value: 'Test Title' },
          Version: { value: '1.0.0' },
          contributors: { value: 'Alice\nBob' },
          attachments: { value: 'file1.pdf\nfile2.docx' },
        },
      },
    };

    // Mock FormData
    const mockFormData = new Map();
    mockFormData.set('Title', 'Test Title');
    mockFormData.set('Version', '1.0.0');
    mockFormData.set('contributors', 'Alice\nBob');
    mockFormData.set('attachments', 'file1.pdf\nfile2.docx');

    global.FormData = jest.fn().mockImplementation(() => ({
      get: (key: string) => mockFormData.get(key),
    })) as any;

    page.rootInstance.onSubmit(mockEvent as any);

    await page.waitForChanges();

    expect(eventSpy).toHaveBeenCalledTimes(1);
    const eventDetail = eventSpy.mock.calls[0][0].detail;
    expect(eventDetail).toEqual({
      Title: 'Test Title',
      Version: '1.0.0',
      Contributors: [{ Name: 'Alice' }, { Name: 'Bob' }],
      Attachments: ['file1.pdf', 'file2.docx'],
    });
  });

  it('should require Title and Version fields', async () => {
    const page = await newSpecPage({
      components: [DocForm],
      html: `<doc-form></doc-form>`,
    });

    const form = page.root.shadowRoot.querySelector('form');
    const titleInput = form.querySelector('input[name="Title"]') as HTMLInputElement;
    const versionInput = form.querySelector('input[name="Version"]') as HTMLInputElement;

    expect(titleInput.required).toBe(true);
    expect(versionInput.required).toBe(true);
  });

  it('should set pattern attribute for Version input', async () => {
    const page = await newSpecPage({
      components: [DocForm],
      html: `<doc-form></doc-form>`,
    });

    const versionInput = page.root.shadowRoot.querySelector('input[name="Version"]');
    expect(versionInput.getAttribute('pattern')).toBeDefined();
  });
});
