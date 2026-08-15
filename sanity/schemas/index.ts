import type { SchemaTypeDefinition } from "sanity";
import { post } from "./post";

// Work/projects are no longer CMS-driven; each project is a custom-built page.
export const schemaTypes: SchemaTypeDefinition[] = [post];
