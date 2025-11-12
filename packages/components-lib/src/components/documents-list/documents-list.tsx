import { Component, Host, Prop, State, Watch, h } from '@stencil/core';
import type { DocumentItem, DocumentList } from './document';

// TODO: Move into types file
enum SortBy {
  Title = 'Title',
  Version = 'Version',
  CreatedAt = 'CreatedAt',
};
const DEFAULT_SORT_BY = SortBy.Title;


type SortableTypes = string | number | Date;

// TODO: Move to general util
const versioningComparisonFn = (versionElement: string, anotherVersionElement: string): number => {
  const versionElementParts = versionElement.split('.').map(num => parseInt(num, 10));
  const anotherVersionElementParts = anotherVersionElement.split('.').map(num => parseInt(num, 10));

  for (let i = 0; i < Math.max(versionElementParts.length, anotherVersionElementParts.length); i++) {
    const versionElementPart = versionElementParts[i] || 0;
    const anotherVersionElementPart = anotherVersionElementParts[i] || 0;

    if (versionElementPart < anotherVersionElementPart) return -1;
    if (versionElementPart > anotherVersionElementPart) return 1;
  }

  return 0;
}

// TODO: Move to genereal util
const regularComparisonFn = (a: SortableTypes, b: SortableTypes): number => {
  if (a < b) return -1;
  if (a > b) return 1;
  return 0;
}

const getComparisonFn = (sortBy: SortBy): ((a: DocumentItem, b: DocumentItem) => number) => {
  switch (sortBy) {
    case SortBy.Version:
      return (a, b) => versioningComparisonFn(a.Version, b.Version);
    case SortBy.CreatedAt:
      return (a, b) => regularComparisonFn(a.CreatedAt, b.CreatedAt);
    case SortBy.Title:
    default:
      return (a, b) => regularComparisonFn(a.Title, b.Title);
  }
}

const parseDocumentsHelper = (documentsStr: string): DocumentList => {
  try {
    const parsedDocument = JSON.parse(documentsStr) as DocumentList;
    parsedDocument.forEach(doc => doc.CreatedAt = new Date(doc.CreatedAt));
    return parsedDocument;
  } catch (e) {
    console.error('Failed to parse documents prop:', e);
    return [];
  }
}

@Component({
  tag: 'documents-list',
  styleUrl: 'documents-list.css',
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
   * Inner state of active documents sorted
   */
  @State() sortBy: SortBy = DEFAULT_SORT_BY;

  componentWillLoad() {
    this.parseDocuments(this.documents);
  }

  @Watch('documents')
  parseDocuments(newValue: string) {
    // TODO: Move try / catch into helper function
    this.currentDocuments = parseDocumentsHelper(newValue);
    console.log('Parsed documents:', this.currentDocuments);
    this.sortDocuments();
  }

  sortDocuments() {
    this.currentDocuments.sort(getComparisonFn(this.sortBy));
  }


  render() {
    return (
      <Host>
        <h2>Documents</h2>
        <div role="toolbar">Sort by:
          <select
            onChange={(event) => {
              const selectedSortBy = (event.target as HTMLSelectElement).value as SortBy;
              this.sortBy = selectedSortBy;
              this.sortDocuments();
            }}
          >
            <option value={SortBy.Title}>Title</option>
            <option value={SortBy.Version}>Version</option>
            <option value={SortBy.CreatedAt}>Created At</option>
          </select>
        </div>
        {this.sortBy}
        <ul>
          {this.currentDocuments.map(doc => (
            <li key={doc.ID}>{doc.Title} | {doc.Version} | {doc.CreatedAt.toISOString()}</li>
          ))}
        </ul>
      </Host>
    );
  }
}
