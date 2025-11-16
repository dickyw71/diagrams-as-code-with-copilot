# Data Flow Diagram (Mermaid)

```mermaid
graph LR
  %% Subgraphs for columns
  subgraph Source
    direction TB
    EMS[EMS]
    HP[High Priority]
    LP[Low Priority]
  end

  subgraph Staging
    direction TB
    HP_Staging["Staging Folder<br/>(High Priority)"]
    LP_Staging["Staging Folder<br/>(Low Priority)"]
  end

  subgraph Destination
    direction TB
    Derby[Derby TLS]
  end

  %% Connections
  EMS --> HP
  EMS --> LP

  HP --> HP_Staging
  LP --> LP_Staging

  HP_Staging --> Derby
  LP_Staging --> Derby
````
