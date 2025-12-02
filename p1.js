//findings
{
  _id: ObjectId(),
  collection: "users",
  findingType: "open_collection",
  severity: "high",
  description: "Collection 'users' exposed without readOnly role",
  evidence: { rules: [...], sampleDoc: {...} },
  suggestedFix: "Create a role with read-only and update IP whitelist",
  status: "open", // open, fixed, ignored
  createdAt: ISODate()
}

// logs (sample)
{
  _id: ObjectId(),
  timestamp: ISODate(),
  sourceIP: "192.168.1.5",
  query: "{ find: 'payments', filter: { $where: '...'} }",
  durationMs: 1200,
  severity: "suspicious"
}
