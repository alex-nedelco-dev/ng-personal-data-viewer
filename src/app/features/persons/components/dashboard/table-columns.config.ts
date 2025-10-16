export interface TableColumnConfig {
  field: string;
  header: string;
  width: string;
  filterType?: 'text' | 'multiselect' | 'none';
  filterField?: string;
  filterOptions?: any[];
  filterPlaceholder?: string;
  sortable?: boolean;
  dataType?: 'text' | 'tags' | 'actions' | 'count';
  customTemplate?: string;
}

export const PERSONS_TABLE_COLUMNS: TableColumnConfig[] = [
  {
    field: 'name',
    header: 'Name',
    width: '200px',
    filterType: 'text',
    filterField: 'name',
    filterPlaceholder: 'Type to search',
    sortable: true,
    dataType: 'text'
  },
  {
    field: 'piiTypes',
    header: 'PII Types',
    width: '400px',
    filterType: 'multiselect',
    filterField: 'piiTypes',
    filterPlaceholder: 'Select PII Types',
    sortable: false,
    dataType: 'tags'
  },
  {
    field: 'dataSourcesCount',
    header: 'Data Sources Count',
    width: '150px',
    filterType: 'none',
    sortable: true,
    dataType: 'count'
  },
  {
    field: 'actions',
    header: '',
    width: '40px',
    filterType: 'none',
    sortable: false,
    dataType: 'actions'
  }
];
