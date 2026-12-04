export interface TagConfig {
  id: string;
  display: string;
  category: string;
  description: string;
  priority: number;
  status: string;
  level_cache: number;
  has_children: boolean;
  resource: string;
  facility: string | null;
}

export interface TagConfigListResponse {
  count: number;
  results: TagConfig[];
}

/**
 * One tag in a set/remove tags request. CARE 3.1 replaced the plain list of
 * tag ids with these objects (a tag may also carry an expiry offset, which
 * this plugin does not use).
 */
export interface TagSetRequest {
  tag: string;
}
