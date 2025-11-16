import { Component, Prop, Host, h, State, Watch } from '@stencil/core';

@Component({
  tag: 'notification-center',
  styleUrl: 'notification-center.scss',
  shadow: true,
})
export class NotificationCenter {
  /**
   * Number of notifications to display
   */
  @Prop({ attribute: 'notificationsCardinal' }) notificationsCardinal: string = '0';

   /**
   * Internal state for the number of notifications to display
   */
  @State() private currentCardinal: number = 0;

  componentWillLoad() {
    this.currentCardinal = parseInt(this.notificationsCardinal);
  }

  @Watch('notificationsCardinal')
  onNotificationsCardinalChange(newValue: string) {
    this.currentCardinal = parseInt(newValue);
  }

  render() {
    return (
      <Host>
        {this.currentCardinal > 0 ? (
          <div class="NotificationCenter fade-in">
              <div class="NotificationCenter__IconWrapper">
                  <span class="NotificationCenter__IconWrapper__Icon material-icons">notifications</span>
                  <span class="NotificationCenter__IconWrapper__BadgeCount">
                    {this.currentCardinal}
                  </span>
              </div>
              <span class="NotificationCenter__Message">New document added</span>
          </div>
        ) : null}
      </Host>
    );
  }
}
