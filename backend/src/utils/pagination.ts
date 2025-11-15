export function getPagination(query: any) {
  const page = Number(query.page || 1);
  const pageSize = Number(query.pageSize || 10);
  const skip = (page - 1) * pageSize;
  const take = pageSize;
  return { page, pageSize, skip, take };
}

export function getSort(sortBy?: string, sortOrder?: string) {
  if (!sortBy) return undefined as any;
  const order = (sortOrder === "desc" ? "desc" : "asc") as "asc" | "desc";
  return { [sortBy]: order } as any;
}
