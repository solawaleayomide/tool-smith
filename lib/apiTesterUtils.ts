export type HttpMethod = "GET" | "POST" | "PUT" | "DELETE";

export type HeaderRow = {
  id: string;
  key: string;
  value: string;
};

export type ResponseState = {
  status: number;
  body: string;
  headers: Array<[string, string]>;
};

export const httpMethods: HttpMethod[] = ["GET", "POST", "PUT", "DELETE"];

export function createHeaderRow(id: string): HeaderRow {
  return { id, key: "", value: "" };
}
