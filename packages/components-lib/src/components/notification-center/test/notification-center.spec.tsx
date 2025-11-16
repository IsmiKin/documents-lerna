import { newSpecPage } from '@stencil/core/testing';
import { NotificationCenter } from '../notification-center';

describe('notification-center', () => {
  it('renders empty when notificationsCardinal is 0', async () => {
    const page = await newSpecPage({
      components: [NotificationCenter],
      html: `<notification-center></notification-center>`,
    });
    expect(page.root.shadowRoot.querySelector('.NotificationCenter')).toBeFalsy();
  });

  it('renders notification when notificationsCardinal is greater than 0', async () => {
    const page = await newSpecPage({
      components: [NotificationCenter],
      html: `<notification-center></notification-center>`,
    });
    page.rootInstance.notificationsCardinal = '5';
    await page.waitForChanges();
    
    expect(page.root.shadowRoot.querySelector('.NotificationCenter')).toBeTruthy();
    expect(page.root.shadowRoot.textContent).toContain('5');
  });
});
