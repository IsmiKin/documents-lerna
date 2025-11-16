import { Component, Host, Prop, State, Watch, h } from '@stencil/core';
import { getComparisonFn } from './helpers/sorting';
import { parseDocuments } from './helpers/documents';
import { SortBy } from './constants';
import type { DocumentItem, DocumentList } from '../../types/document';

const DEFAULT_SORT_BY = SortBy.Title;

const SELECT_SORT_OPTIONS = [
  { value: SortBy.CreatedAt, label: 'Created At ...' },
  { value: SortBy.Title, label: 'Title ...' },
  { value: SortBy.Version, label: 'Version ...' },
]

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

  componentWillLoad() {
    this.parseDocuments(this.documents);
    this.sortDocuments();
  }

  @Watch('documents')
  parseDocuments(newValue: string) {
    this.currentDocuments = parseDocuments(newValue);
  }

  sortDocuments() {
    this.currentDocuments.sort(getComparisonFn(this.sortBy));
  }

  render() {
    return (
      <Host>
        <h2>Documents</h2>
        <div role="toolbar" class="DocumentList__Options">
          <span class="DocumentList__Options__Label">Sort by:</span>
          <span class="DocumentList__Options__Select">
            <select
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
            &#8964;
          </span>

        </div>
        <div class="DocumentList__Documents">
          <div class="DocumentList__Documents__Header DocumentList__Documents__Header--grid">
            <span class="DocumentList__Documents__Header__Name">Name</span>
            <span class="DocumentList__Documents__Header__Contributors">Contributors</span>
            <span class="DocumentList__Documents__Header__Attachments">Attachments</span>
          </div>
          <div class="DocumentList__Documents__Items DocumentList__Documents__Items--grid">
            {this.currentDocuments.map(doc => (
              <document-item documentProp={doc as DocumentItem}></document-item>
            ))}
          </div>
        </div>
      </Host>
    );
  }
}
