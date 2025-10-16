export type PII = Record<string, string[]>;

export interface DataSources {
  documents: string[];
  databases: string[];
  emails: string[];
  chats: string[];
}

export interface Person {
  id: number;
  name: string;
  pii: PII;
  dataSources: DataSources;
  piiTypes?: string[];
  dataSourcesCount?: number;
}

