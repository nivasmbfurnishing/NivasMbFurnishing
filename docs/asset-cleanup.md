# NIVAS cleanup ledger

All eight paths can be restored from Git revision 2cb9db2. The replacement column identifies the active implementation or web derivative. The PNG masters remain in history. The napkin web derivative is smaller in pixel dimensions.

| Removed path | Bytes | Evidence | Replacement |
|---|---:|---|---|
| src/components/ui/SequencePhotos.tsx | 700 | Obsolete photo stack, no importers | LifestyleGallery |
| src/components/ui/useScrollSequence.ts | 2481 | Old native sequence, no callers | useHouseTimeline |
| src/app/sequences.css | 3006 | No CSS import or active sequence markup | house.module.css |
| public/house-review-local.html | 1902 | Local iframe test harness only, no site links, metadata or routes | — |
| generated_images/exec-2bba8c43-203f-43f5-8522-75c5e85783b2.png | 2483282 | Intermediate artwork outside public and build graph, mean grey difference 1.95 / 255 | public/images/house/salon.webp |
| generated_images/exec-4326d62f-7116-4dc3-853b-75a9a91b8b7c.png | 3443177 | Intermediate artwork outside public and build graph, mean grey difference 2.1 / 255 | public/images/house/napkin.webp |
| generated_images/exec-4ef49abf-c11a-48f5-8ee5-a705dd7c30bd.png | 2292072 | Intermediate artwork outside public and build graph, mean grey difference 0.86 / 255 | public/images/house/sheer.webp |
| generated_images/exec-cce7aff5-3bf7-470d-8472-d317c6416625.png | 2543165 | Intermediate artwork outside public and build graph, mean grey difference 1.41 / 255 | public/images/house/rest.webp |

Gross removal of 10769785 bytes. The working tree also gains documentation and code. Git history is unchanged.

Verification covered tracked paths, imports, style selectors, runtime image IDs, compiled HTML, metadata and route conventions. Generated exports were compared against all four House WebPs using 48 × 48 grayscale samples and perceptual hashes. The local review harness was created for development in this project. No commercial public media was removed.
