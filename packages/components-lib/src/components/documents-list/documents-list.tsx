import { Component, Host, Prop, State, EventEmitter, Event, Watch, h } from '@stencil/core';
import { getComparisonFn } from './helpers/sorting';
import { parseDocuments } from './helpers/documents';
import { SortBy, Layout } from './constants';
import { DocumentItemCategory } from '../constants/DocumentItemCategory';
import type { DocumentItem, DocumentList } from '../../types/document';

const DEFAULT_SORT_BY = SortBy.Title;

const SELECT_SORT_OPTIONS : { value: SortBy; label: string }[] = [
  { value: SortBy.CreatedAt, label: 'Created At ...' },
  { value: SortBy.Title, label: 'Title ...' },
  { value: SortBy.Version, label: 'Version ...' },
];

const SELECT_LAYOUT_OPTIONS : { value: Layout; icon: string }[] = [
  { value: Layout.List, icon: 'view_list' },
  { value: Layout.Grid, icon: 'view_module' },
];

@Component({
  tag: 'documents-list',
  styleUrl: 'documents-list.scss',
  shadow: true,
})
export class DocumentsList {
  /**
   * Documents to display in the list
   */
  @Prop() documents: string = '';


  /**
   * Inner state of active documents sorted
   */
  @State() currentDocuments: DocumentList = [];

  /**
   * Inner state current sorting type
   */
  @State() sortBy: SortBy = DEFAULT_SORT_BY;

  /**
   * Inner state current layout type
   */
  @State() layout: Layout = Layout.List;

  /**
   * Inner state current layout type as string
   */
  @State() layoutString: string = '';

  componentWillLoad() {
    this.parseDocuments(this.documents);
    this.sortDocuments();
  }

  @Watch('documents')
  parseDocuments(newValue: string) {
    this.currentDocuments = parseDocuments(newValue);
  }

  private sortDocuments() {
    this.currentDocuments.sort(getComparisonFn(this.sortBy));
  }

  private setLayoutString() {
    this.layoutString = this.layout === Layout.Grid ? 'grid' : 'list';
  }

  /**
   * Inner state to display or hide the form
   */
  @State() private isFormVisible: boolean = false;

  /** * Event emitter to communicate handler parent to save document
   * on localstorage/API and update the list
   */
  @Event() newDocument: EventEmitter;

  render() {
    return (
      <Host>
        <h2>Documents</h2>
        <doc-form
          class={`DocumentList__DocumentForm DocumentList__DocumentForm--${this.isFormVisible ? 'visible' : 'hidden'}`}
          onSaveDocument={(event) => {
            const newDoc = event.detail as DocumentItem;
            this.newDocument.emit(newDoc);
            this.isFormVisible = false;
          }}
          >
          </doc-form>
        <div class={`DocumentList DocumentList--${this.isFormVisible ? 'hidden' : ''}`}>
          <div role="toolbar" class="DocumentList__Options">
            <div class="DocumentList__Options__Sorting">
              <span class="DocumentList__Options__Sorting__Label">Sort by:</span>
              <span class="DocumentList__Options__Sorting__SortBy">
                <select
                  class="DocumentList__Options__SortBy__Select"
                  onChange={(event) => {
                    const selectedSortBy = (event.target as HTMLSelectElement).value as SortBy;
                    this.sortBy = selectedSortBy;
                    this.sortDocuments();
                }}
                >
                {SELECT_SORT_OPTIONS.map(option => (
                  <option value={option.value}>{option.label}</option>
                ))}
              </select>
            </span>
          </div>
          <div class="DocumentList__Options__Layout">
            {SELECT_LAYOUT_OPTIONS.map(option => (
                  <button
                    class={`ActionableButton ${this.layout === option.value ? 'ActionableButton--active' : ''}`}
                    onClick={() => {
                      this.layout = option.value;
                      this.setLayoutString();
                    }}
                    aria-label={`Switch to ${option.value} layout`}
                  >
                    <em class="material-icons">{option.icon}</em>
                  </button>
                ))}
          </div>
        </div>
        <div class="DocumentList__Documents">
          <div class={`DocumentList__Documents__Header DocumentList__Documents__Header--${this.layoutString}`}>
            <span class="DocumentList__Documents__Header__Name">Name</span>
            <span class="DocumentList__Documents__Header__Contributors">Contributors</span>
            <span class="DocumentList__Documents__Header__Attachments">Attachments</span>
          </div>
          <div class={`DocumentList__Documents__Items DocumentList__Documents__Items--${this.layoutString}`}>
            {this.currentDocuments.map(doc => (
              <document-item documentItemCategory={DocumentItemCategory.Document} documentProp={doc as DocumentItem} layout={this.layoutString}></document-item>
            ))}
            <document-item
              documentItemCategory={DocumentItemCategory.NewDocument}
              layout={this.layoutString}
              onClickbutton={() => {
                this.isFormVisible = true;
              }}
              >
              </document-item>
          </div>
        </div>
        </div>
      </Host>
    );
  }
}
