# document-item



<!-- Auto Generated Below -->


## Properties

| Property       | Attribute | Description               | Type                                                                                                                   | Default     |
| -------------- | --------- | ------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ----------- |
| `documentProp` | --        | Documents item to display | `{ Attachments: string[]; Contributors: Contributor[]; CreatedAt: Date; ID: string; Title: string; Version: string; }` | `undefined` |
| `layout`       | `layout`  | Layout type               | `string`                                                                                                               | `'list'`    |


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
