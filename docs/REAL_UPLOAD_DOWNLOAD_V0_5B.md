# Real Upload & Download — V0.5B

## Overview

AgentHR V0.5B implements local Agent Package upload, storage, validation, and authorized download. This is the delivery foundation — the infrastructure needed before integrating real payments (Alipay Sandbox).

## Storage Design

```
storage/
├── packages/.gitkeep    # Materialized deliverable packages
├── uploads/.gitkeep     # User-uploaded archives
├── extracted/.gitkeep   # Safe extraction directory
└── downloads/.gitkeep   # Generated download bundles
```

- All content in `storage/` is git-ignored except `.gitkeep` files
- Maximum upload size: 5 MB
- Maximum files per package: 100

## Safety Guarantees

### Path Traversal Prevention
- All paths validated via `safeStoragePath()` — rejects `../` and absolute paths
- Extracted filenames checked for `..`, `/`, `\` 
- Forbidden filenames blocked: `.env`, `.pem`, `id_rsa`, `credentials`, `token`, `secret`

### Script Execution Prevention
- Validator runs `validateAgentPackage()` — static analysis only
- No code from any package is executed
- No `postinstall`, `npm install`, `pip install`, `curl | sh`

### Upload Flow
```
User selects sample package slug
→ resolveSamplePath(slug) — whitelist check
→ simulateUpload() — copy to storage/uploads
→ extractAndValidate() — safe copy to storage/extracted
→ validateAgentPackage() — static validation
→ UploadedPackage record in DB
```

### Download Flow
```
User requests download via grant ID
→ Check DownloadGrant exists and is ACTIVE
→ Check agent riskLevel — R3/R4 blocked
→ checkDownloadAvailability()
→ generateDownloadManifest()
→ DownloadEvent recorded
```

## Data Models

- **UploadedPackage**: Tracks each upload (original name, storage path, checksum, validation result, status)
- **DownloadEvent**: Audit log of download attempts
- **PackageArtifact**: Individual files within an uploaded package

## R3/R4 Blocking

- R3/R4 agent downloads return 403 AGENT_BLOCKED
- R3/R4 uploads are recorded but marked as blocked
- R3/R4 packages are never materialized for download

## V0.5B Boundaries

| Feature | Status |
|---------|--------|
| Local file storage | ✅ |
| Safe path validation | ✅ |
| Static validator integration | ✅ |
| Upload whitelist (sample packages) | ✅ |
| Download grant metadata | ✅ |
| Download event audit | ✅ |
| R3/R4 blocking | ✅ |
| Real user auth | ❌ V0.6 |
| Cloud storage (S3/OSS) | ❌ V0.6 |
| Real zip upload (multipart) | ❌ V0.6 |
| Signed download URLs | ❌ V0.6 |
| Alipay integration | ❌ V0.6 |

## Why V0.6 Needs Cloud Storage

For production deployment:
1. Alipay payment success → generate signed download URL
2. S3/OSS pre-signed URLs (time-limited, single-use)
3. CDN for large package delivery
4. Virus scanning on upload
5. Checksum verification on download
