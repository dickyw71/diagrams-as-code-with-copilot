```mermaid
flowchart LR
  %% Nodes
  EMS[EMS]
  HP[High Priority]
  SPH["Staging Folder (High Priority)"]
  LP[Low Priority]
  SPL["Staging Folder (Low Priority)"]
  TLS[Derby TLS]

  %% Connections
  EMS --> HP --> SPH --> TLS
  EMS --> LP --> SPL --> TLS

  %% Styling (optional)
  classDef box fill:#ffffff,stroke:#333,stroke-width:1px;
  class EMS,HP,SPH,LP,SPL,TLS box
```
