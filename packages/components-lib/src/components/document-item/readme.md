# document-item



<!-- Auto Generated Below -->


## Properties

| Property               | Attribute                | Description               | Type                                                                                                                   | Default     |
| ---------------------- | ------------------------ | ------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ----------- |
| `documentItemCategory` | `document-item-category` | Documents item to display | `DocumentItemCategory.Document \| DocumentItemCategory.NewDocument`                                                    | `undefined` |
| `documentProp`         | --                       | Documents item to display | `{ Attachments: string[]; Contributors: Contributor[]; CreatedAt: Date; ID: string; Title: string; Version: string; }` | `undefined` |
| `layout`               | `layout`                 | Layout type               | `string`                                                                                                               | `'list'`    |


## Events

| Event         | Description             | Type               |
| ------------- | ----------------------- | ------------------ |
| `clickbutton` | Event emitter for click | `CustomEvent<any>` |


## Dependencies

### Used by

 - [documents-list](../documents-list)

### Graph
```mermaid
graph TD;
  documents-list --> document-item
  style document-item fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
