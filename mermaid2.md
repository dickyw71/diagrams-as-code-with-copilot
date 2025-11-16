<!-- filepath: /Users/richardwheatley/Developer/Mermaid_playground/mermaid2.md -->
```mermaid
flowchart LR
    EMS[EMS]:::system

    EMS --> HighPriority[High Priority]
    EMS --> LowPriority[Low Priority]

    HighPriority --> Staging_High["Staging Folder\n(High Priority)"]
    LowPriority --> Staging_Low["Staging Folder\n(Low Priority)"]

    Staging_High --> DerbyTLS[Derby TLS]:::system
    Staging_Low --> DerbyTLS

    classDef system fill:#eef, stroke:#333, stroke-width:2px;
    classDef folder fill:#fff3cd, stroke:#333, stroke-dasharray:5 3;
    class Staging_High,Staging_Low folder;
```
