# Literature search

The search followed the PRISMA 2020 guidelines. Scopus and IEEE Xplore were queried, with 12 August 2026 as the cutoff for inclusion. Results were limited to English with the database language filter.

## Final Scopus query

First run in December 2025 with the upper limit `PUBYEAR < 2026`, and run again on 12 August 2026 with the limit below, so that work published in 2026 was also retrieved.

```
TITLE ( robot OR robotics OR manipulation OR grasping OR navigation OR embodied
        OR "task planning" OR "human-robot" )
AND TITLE-ABS-KEY ( "large language model" OR "vision-language model"
        OR "foundation model" OR "vision-language-action" OR LLM OR VLM )
AND PUBYEAR > 2018 AND PUBYEAR < 2027
```

## IEEE Xplore query

The equivalent query, with the embodied terms restricted to the document title and the language model terms searched across all metadata. Filter: years 2019 to 2026.

```
("Document Title":robot OR "Document Title":robotics OR "Document Title":manipulation
 OR "Document Title":grasping OR "Document Title":navigation OR "Document Title":embodied
 OR "Document Title":"task planning" OR "Document Title":"human-robot")
AND ("All Metadata":"large language model" OR "All Metadata":"vision-language model"
 OR "All Metadata":"foundation model" OR "All Metadata":"vision-language-action"
 OR "All Metadata":LLM OR "All Metadata":VLM)
```

## Screening counts

| Step | Records |
|---|---|
| Scopus | 2,312 |
| IEEE Xplore | 1,197 |
| Total | 3,509 |
| Duplicates removed | 1,000 |
| Screened by title and abstract | 2,509 |
| Excluded by title | 2,056 |
| Excluded by abstract | 151 |
| Assessed at full text | 302 |
| Excluded at full text | 242 |
| Included from the database search | 60 |
| Found by snowballing and the proceedings search (CoRL, RSS, ICLR, NeurIPS) | 54 |
| Preprints removed from these | 13 |
| Added from snowballing and the proceedings search | 41 |
| **Final set** | **101** |

The raw Scopus and IEEE Xplore exports are not included, because the database terms of use do not allow them to be shared.
