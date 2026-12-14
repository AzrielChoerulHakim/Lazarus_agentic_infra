export function hasRequired(record,schema){return !!record&&typeof record==='object'&&!Array.isArray(record)&&schema.required.every(k=>Object.hasOwn(record,k));}
// Basic required-field check only; not a complete JSON Schema implementation.
