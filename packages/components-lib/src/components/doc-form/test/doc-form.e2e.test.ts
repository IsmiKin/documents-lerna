import { newE2EPage } from '@stencil/core/testing';

describe('doc-form (e2e)', () => {
    it('should render and have hydrated class', async () => {
        const page = await newE2EPage();
        await page.setContent('<doc-form></doc-form>');

        const element = await page.find('doc-form');
        expect(element).not.toBeNull();
        expect(element).toHaveClass('hydrated');
    });
});
