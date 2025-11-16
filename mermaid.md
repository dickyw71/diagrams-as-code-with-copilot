``` mermaid
flowchart LR
    %% Left system
    EMS[EMS]:::system

    %% Priority outputs
    EMS --> HighPriority[HighPriority]
    EMS --> LowPriority[LowPriority]

    %% Staging folders
    HighPriority --> Staging_High["Staging Folder (HighPriority)"]
    LowPriority --> Staging_Low["Staging Folder (LowPriority)"]

    %% Right system
    Staging_High --> DerbyTLS[Derby TLS]:::system
    Staging_Low --> DerbyTLS

    classDef system fill:#eef, stroke:#333, stroke-width:2px;
    classDef folder fill:#fff3cd, stroke:#333, stroke-dasharray:5 3;
    class Staging_High,Staging_Low folder;
```

