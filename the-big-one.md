# The Big One — Mermaid subway-style metabolic map

```mermaid
flowchart LR
  %% Regions (subgraphs) representing colored blocks in the source image
  subgraph GLY ["Glycolysis & Gluconeogenesis"]
    direction TB
    Glc((Glucose)) --> G6P((G6P)) --> F6P((F6P)) --> F1_6BP((F1,6BP)) --> GAP((GAP)) --> PYR((Pyruvate))
  end

  subgraph TCA ["TCA / Krebs cycle"]
    direction TB
    PYR --> AcCoA((Acetyl-CoA)) --> CIT((Citrate)) --> ICT((Isocitrate)) --> AKG((a-KG)) --> SUC((Succinate)) --> FUM((Fumarate)) --> MAL((Malate)) --> OAA((OAA)) --> CIT
  end

  subgraph PPP ["Pentose Phosphate Pathway"]
    direction TB
    G6P --> R5P((Ribose-5P)) --> PRPP((PRPP))
  end

  subgraph LIP ["Lipid metabolism"]
    direction TB
    AcCoA --> MALONYL((Malonyl-CoA)) --> FA(("Fatty acids"))
  end

  subgraph AA ["Amino acid metabolism"]
    direction TB
    OAA --> Asp((Aspartate))
    AKG --> Glu((Glutamate))
  end

  subgraph NUC ["Nucleotide metabolism"]
    direction TB
    PRPP --> Pur((Purines))
    PRPP --> Pyr((Pyrimidines))
  end

  %% Interconnections (major fluxes/links)
  GAP --> PYR
  G6P --> R5P
  AcCoA --> CitrateLink["Citrate export"]
  CitrateLink --> AcCoA
  OAA --> Asp --> NUC
  Glu --> AA

  %% Styling to resemble colored regions from the image
  classDef glycolysis fill:#fde0c3,stroke:#b85a00,color:#000;
  classDef tca fill:#f8d7da,stroke:#b71c1c,color:#000;
  classDef ppp fill:#e6f5d0,stroke:#2e7d32,color:#000;
  classDef lipid fill:#fff3b0,stroke:#f57f17,color:#000;
  classDef aa fill:#e7eef8,stroke:#1565c0,color:#000;
  classDef nuc fill:#f3e5f5,stroke:#6a1b9a,color:#000;

  class GLY glycolysis;
  class TCA tca;
  class PPP ppp;
  class LIP lipid;
  class AA aa;
  class NUC nuc;

  %% Small legend
  subgraph LEGEND [Legend]
    direction LR
    L1["Glucose -> Pyruvate (Glycolysis)"]
    L2["Pyruvate -> Acetyl-CoA -> TCA"]
    L3["R5P -> PRPP -> Nucleotides"]
  end
```
