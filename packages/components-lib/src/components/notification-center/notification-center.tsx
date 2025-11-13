import { Component, Prop, Host, h, State, Watch } from '@stencil/core';

@Component({
  tag: 'notification-center',
  styleUrl: 'notification-center.css',
  shadow: true,
})
export class NotificationCenter {
  /**
   * Number of notifications to display
   */
  @Prop({ attribute: 'notificationsCardinal' }) notificationsCardinal: string = '0';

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
        NOTIFICATION CENTER {this.currentCardinal}
        {this.currentCardinal > 0 ? (
          <div class="NotificationCenter">
            {this.currentCardinal}
          </div>
        ) : null}
        <slot></slot>
      </Host>
    );
  }
}
