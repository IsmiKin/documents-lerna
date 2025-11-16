# documents-list



<!-- Auto Generated Below -->


## Properties

| Property    | Attribute   | Description                      | Type     | Default |
| ----------- | ----------- | -------------------------------- | -------- | ------- |
| `documents` | `documents` | Documents to display in the list | `string` | `''`    |


## Events

| Event         | Description                                                                                            | Type               |
| ------------- | ------------------------------------------------------------------------------------------------------ | ------------------ |
| `newDocument` | * Event emitter to communicate handler parent to save document on localstorage/API and update the list | `CustomEvent<any>` |


## Dependencies

### Depends on

- [doc-form](../doc-form)
- [document-item](../document-item)

### Graph
```mermaid
graph TD;
  documents-list --> doc-form
  documents-list --> document-item
  style documents-list fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
