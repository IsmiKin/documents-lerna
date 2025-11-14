import { newE2EPage } from '@stencil/core/testing';

describe('document-item', () => {
  it('renders', async () => {
    const page = await newE2EPage();
    await page.setContent('<document-item></document-item>');

    const element = await page.find('document-item');
    expect(element).toHaveClass('hydrated');
  });
});
