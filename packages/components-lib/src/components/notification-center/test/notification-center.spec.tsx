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

  it('does not render notification when currentCardinal is 0', async () => {
    const page = await newSpecPage({
      components: [NotificationCenter],
      html: `<notification-center notificationsCardinal="0"></notification-center>`,
    });
    expect(page.root.shadowRoot.querySelector('.NotificationCenter')).toBeNull();
  });

  it('renders notification with correct badge count and message when currentCardinal > 0', async () => {
    const page = await newSpecPage({
      components: [NotificationCenter],
      html: `<notification-center notificationsCardinal="3"></notification-center>`,
    });
    const notification = page.root.shadowRoot.querySelector('.NotificationCenter');
    expect(notification).toBeTruthy();
    expect(notification.querySelector('.NotificationCenter__IconWrapper__BadgeCount')?.textContent).toBe('3');
    expect(notification.querySelector('.NotificationCenter__Message')?.textContent).toBe('New document added');
  });

  it('updates the notification when notificationsCardinal prop changes', async () => {
    const page = await newSpecPage({
      components: [NotificationCenter],
      html: `<notification-center notificationsCardinal="2"></notification-center>`,
    });
    page.rootInstance.notificationsCardinal = '7';
    await page.waitForChanges();
    const badge = page.root.shadowRoot.querySelector('.NotificationCenter__IconWrapper__BadgeCount');
    expect(badge?.textContent).toBe('7');
  });
});
