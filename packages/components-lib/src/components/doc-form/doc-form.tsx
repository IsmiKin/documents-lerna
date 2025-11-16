import { Component, Host, h } from '@stencil/core';

@Component({
  tag: 'doc-form',
  styleUrl: 'doc-form.sass',
  shadow: true,
})
export class DocForm {
  render() {
    return (
      <Host>
        <form class="DocForm__Form">
          <label class="DocForm__Label" htmlFor="title">Title:</label>
          <input type="text" id="title" name="title" class="DocForm__Input" />

          <label class="DocForm__Label" htmlFor="version">Version:</label>
          <input type="text" id="version" name="version" class="DocForm__Input" />

          <label class="DocForm__Label" htmlFor="contributors">Contributors (comma separated):</label>
          <input type="text" id="contributors" name="contributors" class="DocForm__Input" />

          <label class="DocForm__Label" htmlFor="attachments">Attachments (comma separated):</label>
          <input type="text" id="attachments" name="attachments" class="DocForm__Input" />

          <button type="submit" class="DocForm__SubmitButton">Submit</button>
        </form>
      </Host>
    );
  }
}
