import { loadRespecWithConfiguration } from "https://logius-standaarden.github.io/publicatie/respec/organisation-config.mjs";
import { generateMermaidFigures } from "https://logius-standaarden.github.io/publicatie/respec/plugins/mermaid.mjs";

loadRespecWithConfiguration({
  authors: [ { 
        "name" : "Pieter Hering",
        "url" : "https://logius.nl/standaarden"
      } ],
  editors: [ 
      { 
        "name" : "Peter Haasnoot",
        "url" : "https://logius.nl"
      }
    ],
  github: "https://github.com/Logius-standaarden/Digikoppeling-Koppelvlakstandaard-GB",
  previousPublishDate: "2022-04-11",
  previousPublishVersion: "3.8.1",
  pubDomain: "dk",
  pubSubDomain: "gb",
  publishDate: "2026-09-09",
  publishVersion: "3.9",
  shortName: "gb",
  specStatus: "WV",
  specType: "ST",

  postProcess: [
    generateMermaidFigures
  ],
});
