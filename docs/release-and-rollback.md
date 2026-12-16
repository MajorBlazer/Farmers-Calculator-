# Release and rollback procedure

Use a development branch and pull request. Require the checks job to pass, inspect changes and resolve conversations before merging. Never bypass protection for a routine release.

Known baseline: main merge commit 87d15482838c14713e4abda911338dff88befa13 (v7.0, documentation-only merge). Before each release record the last known good commit and verify Pages deployment.

If a release fails, create a rollback branch from current main, revert the offending merge (git revert -m 1 MERGE_SHA for a merge commit, or git revert SHA for an ordinary commit), open a pull request and require checks to pass. For multiple commits review the revert order. Verify the deployed page and calculations after merging. Do not force push or delete main. Keep credentials and farm data out of the repository.

Outstanding: actual browser and network tests, deployment headers, independent financial review and direct-push enforcement verification. A documented rollback is not a tested rollback.
