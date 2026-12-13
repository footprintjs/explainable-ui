### Breaking

- Migration: upgrade the optional Foottrace peer from `^2.3.1` to `^3.3.1` for
  `/record` and scoped Backtrack. Upgrade readers and producers together, refresh
  the lockfile and check `npm ls foottrace --all` for duplicate installations.
  The new minimum rejects ambiguous lookups at duplicate full addresses.
  Graph-only consumers can still omit Foottrace. Node 22 remains the minimum.
