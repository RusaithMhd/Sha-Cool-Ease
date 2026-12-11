# SHACOOLEASE asset manifest

## Compressor render sequence

| Source | Count | Format | Use |
| --- | ---: | --- | --- |
| `render_sequence/frame_0001.png`–`frame_0150.png` | 150 | PNG | Original desktop renders; preserved |
| `public/assets/sequences/compressor/frame-0001.webp`–`frame-0150.webp` | 150 | WebP | Desktop canvas sequence |
| `public/assets/sequences/compressor-mobile/frame-0001.webp`–`frame-0150.webp` | 150 | WebP | Mobile sequence variant |

Browser inspection confirmed requests for distinct frames from the public desktop sequence (including the opening, exploded and reassembled states). The canvas reports 150 frames. The source PNGs were not modified. It is a pre-rendered frame sequence and is not a live Three.js model.

## Image families

`public/assets/images/` contains 25 raster assets plus the hero image specification (`HERO-IMAGE-SPEC.md`). The library covers:

- Hero assembly and rim-lit compressor images.
- Compressor, rotors, valve deck, heat exchanger, copper stator and condenser equipment renders.
- Process stages for consultation, commissioning and system design.
- Plant, chiller and skid project imagery.
- Cold room, commercial, industrial, maintenance, installation and energy-efficiency service imagery.

The old full-size compressor PNG remains as a source asset. The homepage uses optimized WebP assets. Service and industry selectors now use the clean compressor/plant imagery where it is relevant.

## Duplicate content hashes

The following paths contain byte-identical image data. They are retained for path compatibility:

- `engineering/process-commissioning.webp` = `equipment/copper-stator-macro.webp`
- `engineering/process-consultation.webp` = `hero/hero-skid.webp`
- `engineering/process-design.webp` = `equipment/compressor-exploded.webp`
- `equipment/condenser-skid.webp` = `services/commercial-refrigeration.webp`
- `equipment/plate-heat-exchanger.webp` = `projects/project-skid.webp` = `services/energy-efficiency.webp`
- `equipment/screw-rotors-macro.webp` = `services/maintenance.webp`
- `equipment/valve-deck-open.webp` = `services/installation.webp`
- `industries/plant-environment.webp` = `projects/project-plant.webp`
- `projects/project-chiller.webp` = `services/industrial-refrigeration.webp`

## Known gaps

- There are no unique verified customer/site photographs for each of the seven sectors. Generic equipment imagery is used as illustrative engineering imagery; it must not imply a named installation or customer endorsement.
- The 2.32 MB raw expansion-valve PNG is a source asset; confirm whether it is still needed before removing or optimizing it.
- The GLB and Draco files are separate model assets; no live 3D view is claimed by the current sequence section.
