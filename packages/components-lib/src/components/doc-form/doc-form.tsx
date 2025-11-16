import { Component, Host, h, Event, EventEmitter } from '@stencil/core';
import type { Contributor } from '@workspace/shared-lib/types/Document';
import { DocumentItem } from '../../types/document';
import { splitterTextArea } from '../../utils/utils';
import { regexPatternSemVersion } from '../../constants/regexPatterns';

@Component({
  tag: 'doc-form',
  styleUrl: 'doc-form.scss',
  shadow: true,
})
export class DocForm {

  /**    /**
    * Event emitter for click
    */
  @Event() saveDocument: EventEmitter;


  onSubmit(event: Event): void {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const formData = new FormData(form);

    const title = formData.get('Title') as string;
    const version = formData.get('Version') as string;
    const contributors = splitterTextArea(formData.get('contributors') as string);
    const attachments = splitterTextArea(formData.get('attachments') as string);
    // TODO: Missing some proper validation

    const newDocument: Partial<DocumentItem> = {
      Title:title,
      Version: version,
      Contributors: contributors.map(name => ({ Name: name } as Contributor)),
      Attachments: attachments,
    };
    console.log('Document Data:', {
      title,
      version,
      contributors,
      attachments,
    });
    this.saveDocument.emit(newDocument);
  }

  render() {
    return (
      <Host>
        <div class="DocForm__FormContainer">
          <form class="DocForm__Form" id="newDocForm" onSubmit={this.onSubmit.bind(this)}>
              <div class="DocForm__Form__Group">
                  <label htmlFor="Title">Title</label>
                  <input type="text" id="Title" name="Title" placeholder="Title" required />
              </div>
              <div class="DocForm__Form__Group">
                  <label htmlFor="Version">Version</label>
                  <input type="text" id="Version" name="Version" placeholder="Version" pattern={regexPatternSemVersion.toString()} required />
              </div>

              <div class="DocForm__Form__Group">
                  <label htmlFor="contributors">Contributors</label>
                  <textarea id="contributors" name="contributors" rows={3} placeholder="Add the contributors (one per line)"></textarea>
              </div>

              <div class="DocForm__Form__Group">
                  <label htmlFor="attachments">Attachments</label>
                  <textarea id="attachments" name="attachments" rows={3} placeholder="Add the attachments (one per line)"></textarea>
              </div>

              <button type="submit" class="DocForm__SubmitButton">
                  Save document
              </button>

          </form>
        </div>
      </Host>
    );
  }
}
