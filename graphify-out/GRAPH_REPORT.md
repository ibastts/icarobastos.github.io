# Graph Report - icarobastos.github.io  (2026-12-14)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 40 nodes · 80 edges · 9 communities (7 shown, 2 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Community 0
- Community 1
- Community 2
- Community 3
- Community 4
- Community 5
- Community 6
- Community 7
- Community 8

## God Nodes (most connected - your core abstractions)
1. `init()` - 18 edges
2. `slidePill()` - 8 edges
3. `escapeHtml()` - 7 edges
4. `setupCommandPalette()` - 6 edges
5. `renderProjects()` - 5 edges
6. `copyEmail()` - 4 edges
7. `setupRevealAndScrollSpy()` - 4 edges
8. `step()` - 4 edges
9. `setupFilters()` - 4 edges
10. `setupProjectModal()` - 4 edges

## Surprising Connections (you probably didn't know these)
- `init()` --calls--> `copyEmail()`  [EXTRACTED]
  script.js → script.js  _Bridges community 0 → community 2_
- `setupCommandPalette()` --calls--> `copyEmail()`  [EXTRACTED]
  script.js → script.js  _Bridges community 0 → community 5_
- `init()` --calls--> `setupRevealAndScrollSpy()`  [EXTRACTED]
  script.js → script.js  _Bridges community 1 → community 2_
- `setupEfficiencyChart()` --calls--> `slidePill()`  [EXTRACTED]
  script.js → script.js  _Bridges community 1 → community 7_
- `step()` --calls--> `easeOutQuad()`  [EXTRACTED]
  script.js → script.js  _Bridges community 1 → community 6_

## Import Cycles
- None detected.

## Communities (9 total, 2 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.38
Nodes (6): allProjects, copyEmail(), fallbackProfile, setupSpotlight(), setupTheme(), showToast()

### Community 1 - "Community 1"
Cohesion: 0.38
Nodes (7): applyPillClip(), easeInOutQuad(), getPillEdges(), setupRevealAndScrollSpy(), syncNavPill(), slidePill(), step()

### Community 2 - "Community 2"
Cohesion: 0.40
Nodes (6): animateSkillBars(), fetchProfile(), init(), renderProfile(), renderProjects(), setupFilters()

### Community 3 - "Community 3"
Cohesion: 0.50
Nodes (3): classifyProject(), setupProjectModal(), showProject()

### Community 4 - "Community 4"
Cohesion: 0.50
Nodes (4): escapeHtml(), renderEducation(), renderExperience(), renderSkills()

### Community 5 - "Community 5"
Cohesion: 0.83
Nodes (4): setupCommandPalette(), close(), open(), renderCmds()

### Community 6 - "Community 6"
Cohesion: 0.67
Nodes (3): easeOutQuad(), setupKpiAnimations(), tick()

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `init()` connect `Community 2` to `Community 0`, `Community 1`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 7`, `Community 8`?**
  _High betweenness centrality (0.188) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `setupCommandPalette()` (e.g. with `close()` and `open()`) actually correct?**
  _`setupCommandPalette()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Why does `setupCommandPalette()` connect `Community 5` to `Community 0`, `Community 2`?**
  _High betweenness centrality (0.113) - this node is a cross-community bridge._
- **Why does `setupEfficiencyChart()` connect `Community 7` to `Community 0`, `Community 1`, `Community 2`?**
  _High betweenness centrality (0.100) - this node is a cross-community bridge._