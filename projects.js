// projects.js
const projects = [
  {
    id: 1,
    name: 'SequenceServer',
    description: 'Intuitive web interface for running BLAST',
    url: 'https://github.com/wurmlab/sequenceserver',
    category: 'eines',
    year: 2013
  },
  {
    id: 2,
    name: 'Bio-MCP BLAST',
    description: 'MCP server for NCBI BLAST searches',
    url: 'https://github.com/bio-mcp/bio-mcp-blast', 
    category: 'eines',
    year: 2019
  },
  {
    id: 3,
    name: 'Biopython',
    description: 'BioPython library for computational biology & BLAST interfaces:',
    url: 'https://github.com/biopython/biopython',
    category: 'llibreria',
    year: 2001
  },
  {
    id: 4,
    name: 'Genoogle',
    description: 'Fast similar DNA sequence searching engine',
    url: 'https://github.com/felipealbrecht/Genoogle',
    category: 'eines',
    year: 2015
  },
  {
    id: 5,
    name: 'Public Health Bioinformatics',
    description: 'Workflows for genomic epidemiology',
    url: 'https://github.com/theiagen/public_health_bioinformatics',
    category: 'eines',
    year: 2018
  },
  {
    id: 6,
    name: 'Awesome Bioinformatics',
    description: 'Curated bioinformatics libs & tools list',
    url: 'https://github.com/danielecook/Awesome-Bioinformatics',
    category: 'recursos',
    year: 2020
  }
];

let currentId = projects.length + 1;

module.exports = { projects, currentId };